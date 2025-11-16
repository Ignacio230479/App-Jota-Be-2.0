# 📋 App Checklist Pre-Viaje - Distribuidora Jota Be

Aplicación web para gestión de checklists pre-viaje de la flota de Distribuidora Jota Be, integrada con n8n para automatización de procesos.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.4-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.3.1-646cff)

## 🚀 Características

- ✅ **Autenticación por PIN** - Sistema de roles (admin, user, guest)
- ✅ **Carga dinámica de datos** - Unidades y choferes desde Google Sheets
- ✅ **Checklist configurable** - Configuración flexible vía CSV
- ✅ **Integración n8n** - Envío automático de datos al webhook
- ✅ **Responsive Design** - Optimizado para móviles y tablets
- ✅ **TypeScript** - Código tipado y robusto
- ✅ **Tailwind CSS** - Diseño moderno y consistente

## 📁 Estructura del Proyecto

```
appjotabe-pretrip-checklist/
├── src/
│   ├── components/           # Componentes React
│   │   ├── Card.tsx
│   │   ├── TextInput.tsx
│   │   ├── TextAreaInput.tsx
│   │   ├── DateTimeInput.tsx
│   │   ├── EditableSelectInput.tsx
│   │   ├── SelectInput.tsx
│   │   ├── StatusSelect.tsx
│   │   ├── ConditionSelect.tsx
│   │   ├── ChecklistItem.tsx
│   │   ├── ChecklistSection.tsx
│   │   └── LoginScreen.tsx
│   ├── App.tsx               # Componente principal
│   ├── config.ts             # Configuración (webhooks, URLs)
│   ├── main.tsx              # Punto de entrada
│   └── index.css             # Estilos globales
├── public/                   # Archivos estáticos
├── index.html                # HTML principal
├── package.json              # Dependencias
├── vite.config.ts            # Configuración Vite
├── tsconfig.json             # Configuración TypeScript
├── tailwind.config.js        # Configuración Tailwind
├── postcss.config.js         # Configuración PostCSS
└── README.md                 # Este archivo
```

## 🛠️ Instalación y Configuración

### Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Cuenta en n8n (Railway o self-hosted)
- Google Sheets con datos de unidades y choferes

### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/TU_USUARIO/appjotabe-pretrip-checklist.git
cd appjotabe-pretrip-checklist
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

### Paso 3: Configurar Webhooks y URLs

Edita `src/config.ts` con tus URLs:

```typescript
export const config = {
  webhookUrl: 'TU_URL_DE_N8N/webhook/Aplicacion_mobil',
  sheets: {
    unidades: 'URL_DE_TU_SHEET_UNIDADES',
    choferes: 'URL_DE_TU_SHEET_CHOFERES',
    checklistConfig: 'URL_DE_TU_SHEET_CONFIG',
  },
  auth: {
    adminPin: '7777',
    guestPin: '1234',
  },
};
```

### Paso 4: Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Paso 5: Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 🔧 Configuración de n8n

### Workflow Requerido

El workflow de n8n debe tener:

1. **Webhook Node**
   - Método: POST
   - Path: `Aplicacion_mobil`
   - Respuesta: JSON

2. **Respond to Webhook**
   - Headers CORS configurados:
     - `Access-Control-Allow-Origin: *`
     - `Access-Control-Allow-Methods: POST, OPTIONS, GET`
     - `Access-Control-Allow-Headers: Content-Type`

3. **Google Sheets Node** (opcional)
   - Para guardar respuestas
   - Configurar según tus necesidades

### Estructura de Datos Enviados

```json
{
  "unit": "Volvo FH16",
  "mileage": "152340",
  "driver": "Juan Pérez",
  "dateTime": "2025-11-16T15:30",
  "workshopNotes": "Ruido en puerta conductor",
  "email": "chofer@jotabe.com",
  "checklist": {
    "luces": "ok",
    "frenos": "falla",
    "neumaticos": "ok",
    ...
  },
  "submittedAt": "2025-11-16T18:30:00.000Z",
  "userRole": "user"
}
```

## 📊 Google Sheets - Formato Requerido

### Sheet: Unidades
```csv
Volvo FH16
Scania R450
Mercedes Actros
```

### Sheet: Choferes
```csv
Nombre,PIN
Juan Pérez,1111
María González,2222
```

### Sheet: Configuración Checklist
```csv
sectionId,sectionTitle,itemId,itemLabel,itemType
safety,Seguridad,luces,Luces,status
safety,Seguridad,frenos,Frenos,status
unitCondition,Estado Unidad,neumaticos,Neumáticos,condition
```

## 🚀 Deploy

### Vercel (Recomendado)

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Instala Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build y deploy:
```bash
npm run build
netlify deploy --prod
```

### GitHub Pages

```bash
npm run build
# Sube la carpeta dist/ a la rama gh-pages
```

## 🔐 Seguridad

- Los PINs se validan en el frontend (para prototipo)
- Para producción, implementar autenticación backend
- HTTPS requerido en producción
- Variables de entorno para datos sensibles

## 🧪 Testing

```bash
# Ejecutar tests (cuando se implementen)
npm test

# Linter
npm run lint
```

## 📝 Tipos de Usuario

| Rol | PIN | Permisos |
|-----|-----|----------|
| Admin | 7777 | Acceso completo |
| User | Desde sheet | Puede enviar checklists |
| Guest | 1234 | Solo lectura |

## 🛣️ Roadmap

- [ ] Backend con autenticación JWT
- [ ] PWA para uso offline
- [ ] Notificaciones push
- [ ] Historial de checklists
- [ ] Dashboard de reportes
- [ ] Firma digital
- [ ] Carga de fotos

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado de **Distribuidora Jota Be**.

## 👨‍💻 Autor

**Giovanni Servicios IA**  
CEO: Juan Ignacio Cedrolla  
Email: contacto@giovanni-ia.com

## 🙏 Agradecimientos

- Equipo de Distribuidora Jota Be
- Comunidad de n8n
- Documentación de React y TypeScript

---

**Versión:** 1.0.0  
**Última actualización:** Noviembre 2025
