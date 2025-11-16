# ⚡ Quick Start - 5 Minutos

## 🚀 Setup Rápido

### 1. Clonar y configurar (2 min)

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/appjotabe-pretrip-checklist.git
cd appjotabe-pretrip-checklist

# Instalar dependencias
npm install
```

### 2. Configurar URLs (1 min)

Edita `src/config.ts`:

```typescript
export const config = {
  webhookUrl: 'https://primary-production-e953.up.railway.app/webhook/Aplicacion_mobil',
  // ... resto del config
};
```

### 3. Ejecutar (30 seg)

```bash
npm run dev
```

Abre: http://localhost:3000

### 4. Probar (1 min)

- Login con PIN: `7777` (admin) o `1234` (guest)
- Completa el formulario
- Envía

### 5. Verificar (30 seg)

- Ve a n8n → Executions
- Deberías ver la ejecución
- Revisa Google Sheets

## ✅ Checklist de Verificación

- [ ] App corre en localhost:3000
- [ ] Login funciona
- [ ] Se cargan unidades
- [ ] Se cargan choferes
- [ ] Se carga configuración del checklist
- [ ] Formulario se puede completar
- [ ] Envío funciona (ver n8n)
- [ ] Datos llegan a Google Sheets

## 🐛 Problemas Comunes

### No carga nada
```bash
# Limpia cache
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Error de CORS
- Verifica headers en n8n Respond to Webhook
- Verifica que el workflow esté activo

### No llegan datos a n8n
- Verifica URL del webhook en `config.ts`
- Verifica en consola del navegador (F12)
- Revisa logs de n8n

## 📱 Deploy Rápido

### Vercel (más rápido)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod
```

## 🎯 Próximos Pasos

1. **Personalizar**
   - Colores en `tailwind.config.js`
   - Texto en componentes
   - Logos en `public/`

2. **Configurar Google Sheets**
   - Ver README.md sección "Google Sheets"
   - Formato correcto de CSVs

3. **Workflow n8n**
   - Ver WORKFLOW_N8N.md
   - Personalizar notificaciones

4. **Deploy**
   - Ver DEPLOYMENT.md
   - Elegir plataforma

## 📚 Documentación

- **README.md** - Documentación completa
- **DEPLOYMENT.md** - Guía de deploy
- **WORKFLOW_N8N.md** - Documentación del backend
- **QUICK_START.md** - Este archivo

## 🆘 Ayuda

**GitHub Issues:**  
https://github.com/TU_USUARIO/appjotabe-pretrip-checklist/issues

**Email:**  
contacto@giovanni-ia.com

---

**Tiempo total:** ~5 minutos 🎉
