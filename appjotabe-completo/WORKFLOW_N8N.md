# 🔄 Documentación del Workflow n8n

## 📋 Resumen

Este documento describe cómo funciona el workflow de n8n que recibe los datos del checklist pre-viaje.

## 🎯 Arquitectura

```
App React
    ↓ (POST)
Webhook n8n
    ↓
Procesar datos
    ↓
├─→ Google Sheets (guardar respuestas)
├─→ Telegram (notificaciones)
└─→ Respuesta al cliente
```

## 🔌 Nodo Webhook

### Configuración
- **HTTP Method**: POST
- **Path**: `Aplicacion_mobil`
- **Authentication**: None (público)

### Headers CORS Requeridos
```javascript
{
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
  "Access-Control-Allow-Headers": "Content-Type"
}
```

### Payload Recibido
```json
{
  "unit": "string",              // Unidad del vehículo
  "mileage": "string",           // Kilometraje actual
  "driver": "string",            // Nombre del conductor
  "dateTime": "string",          // Fecha y hora (ISO)
  "workshopNotes": "string",     // Notas para el taller
  "email": "string",             // Email (opcional)
  "checklist": {                 // Objeto con resultados
    "luces": "ok|falla",
    "frenos": "ok|falla",
    // ... más items
  },
  "submittedAt": "string",       // Timestamp de envío
  "userRole": "admin|user|guest" // Rol del usuario
}
```

## 🔧 Nodos del Workflow

### 1. Webhook (Entrada)
- Recibe el POST con los datos
- Valida estructura JSON
- Activa el workflow

### 2. Code Node - Procesar Datos
```javascript
// Ejemplo de procesamiento
const items = $input.all();

return items.map(item => {
  const data = item.json;
  
  // Calcular estadísticas
  const checklist = data.checklist;
  const fallas = Object.values(checklist)
    .filter(v => v === 'falla')
    .length;
  
  const total = Object.keys(checklist).length;
  const porcentajeOK = ((total - fallas) / total * 100).toFixed(2);
  
  return {
    json: {
      ...data,
      estadisticas: {
        totalItems: total,
        fallas: fallas,
        porcentajeOK: porcentajeOK
      }
    }
  };
});
```

### 3. Google Sheets - Guardar Respuestas
- **Operación**: Append
- **Sheet**: "Respuestas"
- **Mapping**: Automático desde JSON

Columnas sugeridas:
```
Fecha | Unidad | Conductor | Kilometraje | Total Items | Fallas | % OK | Notas Taller
```

### 4. Google Sheets - Intervencion
Si hay fallas, registrar en sheet "Intervencion":
```
Fecha | Unidad | Chofer | Fallas | Novedades | Urgente | Programar
```

### 5. Telegram - Notificaciones
Enviar notificaciones a operarios cuando:
- Hay fallas críticas (frenos, dirección, luces)
- % OK < 80%
- Notas de taller importantes

**Usuarios notificados:**
- Isaac Carabajal
- Guillermo Villanueva
- Emanuel Vallejos  
- Juan Ignacio Cedrolla (Jefe Mantenimiento)

Formato del mensaje:
```
🚨 CHECKLIST PRE-VIAJE

🚛 Unidad: {unit}
👤 Conductor: {driver}
📅 Fecha: {dateTime}
📊 Estado: {porcentajeOK}% OK

❌ Fallas detectadas:
{lista de fallas}

📝 Notas: {workshopNotes}
```

### 6. Respond to Webhook
Enviar respuesta al frontend:
```json
{
  "success": true,
  "message": "Checklist recibido correctamente",
  "id": "uuid-generado",
  "timestamp": "2025-11-16T18:30:00Z"
}
```

## 📊 Flujo Completo

```mermaid
graph TD
    A[App React] -->|POST| B[Webhook]
    B --> C{Validar Datos}
    C -->|Error| D[Error Response]
    C -->|OK| E[Procesar]
    E --> F[Calcular Stats]
    F --> G[Guardar Respuestas]
    F --> H{Hay Fallas?}
    H -->|Sí| I[Sheet Intervencion]
    H -->|Sí| J[Notificar Telegram]
    H -->|No| K[OK Response]
    I --> K
    J --> K
    G --> K
    K --> L[Cliente]
```

## 🔍 Debugging

### Ver Ejecuciones
1. n8n Dashboard → Executions
2. Ver última ejecución
3. Revisar cada nodo

### Logs Importantes
- **Webhook**: Verifica que lleguen los datos
- **Code Node**: Console.log para debug
- **Sheets**: Verifica permisos de escritura
- **Telegram**: Verifica bot token

### Errores Comunes

**Error: CORS**
```
Solución: Agregar headers en Respond to Webhook
```

**Error: Sheet no actualiza**
```
Solución: 
1. Verificar credenciales OAuth
2. Verificar permisos del sheet
3. Verificar mapping de columnas
```

**Error: Telegram no envía**
```
Solución:
1. Verificar bot token
2. Verificar chat IDs
3. Verificar formato del mensaje
```

## 🧪 Testing del Workflow

### Test Manual en n8n
1. Click en "Execute Workflow"
2. En nodo Webhook → "Listen for test event"
3. Enviar POST desde Postman/curl

```bash
curl -X POST https://tu-n8n.railway.app/webhook/Aplicacion_mobil \
  -H "Content-Type: application/json" \
  -d '{
    "unit": "Test-Unit",
    "mileage": "100000",
    "driver": "Test Driver",
    "dateTime": "2025-11-16T12:00",
    "workshopNotes": "Test notes",
    "email": "test@example.com",
    "checklist": {
      "luces": "ok",
      "frenos": "falla"
    },
    "submittedAt": "2025-11-16T12:00:00Z",
    "userRole": "user"
  }'
```

### Test desde App
1. Completa formulario
2. Envía
3. Verifica en n8n Executions
4. Verifica en Google Sheets
5. Verifica notificación Telegram

## 📈 Mejoras Futuras

- [ ] Autenticación del webhook
- [ ] Rate limiting
- [ ] Retry logic para fallos
- [ ] Almacenar en base de datos
- [ ] Dashboard de estadísticas
- [ ] Alertas por email
- [ ] Integración con WhatsApp
- [ ] Historial de mantenimiento
- [ ] Predicción de fallas con IA

## 🔐 Seguridad

### Producción
1. **Autenticar webhook**
   ```javascript
   // En Code Node antes de procesar
   const apiKey = $json.headers['x-api-key'];
   if (apiKey !== 'TU_API_KEY_SECRETA') {
     throw new Error('Unauthorized');
   }
   ```

2. **Validar datos**
   ```javascript
   const required = ['unit', 'driver', 'mileage'];
   for (const field of required) {
     if (!$json[field]) {
       throw new Error(`Missing field: ${field}`);
     }
   }
   ```

3. **Sanitizar input**
   ```javascript
   const sanitize = (str) => {
     return str.replace(/<script>/gi, '');
   };
   ```

## 📞 Soporte

Para modificar el workflow:
1. Accede a n8n Railway
2. Busca "Actualizacion Datos Pre Viaje JB 2.0"
3. Edita según necesidades

**Contacto:**  
Giovanni Servicios IA  
CEO: Juan Ignacio Cedrolla
