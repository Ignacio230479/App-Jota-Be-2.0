# 🚀 Guía de Deployment

Esta guía te ayudará a deployar la aplicación en diferentes plataformas.

## 📋 Pre-requisitos

- Código en GitHub
- Workflow de n8n activo en Railway
- Google Sheets configurados

## 1️⃣ Vercel (Recomendado)

### ¿Por qué Vercel?
- ✅ Deploy automático desde GitHub
- ✅ SSL gratuito
- ✅ CDN global
- ✅ Optimización automática

### Pasos:

1. **Ir a Vercel**
   - https://vercel.com
   - Sign up con tu cuenta de GitHub

2. **Importar Repositorio**
   - Click en "Add New Project"
   - Selecciona tu repositorio `appjotabe-pretrip-checklist`

3. **Configurar Build**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Variables de Entorno** (opcional si usas .env)
   - No son necesarias si usas `config.ts` hardcodeado

5. **Deploy**
   - Click "Deploy"
   - Espera 1-2 minutos
   - Tu app estará en `https://tu-app.vercel.app`

### Deploy Automático
- Cada push a `main` desplegará automáticamente
- Crea branches para testing: se generan previews

## 2️⃣ Netlify

### Pasos:

1. **Ir a Netlify**
   - https://netlify.com
   - Sign up con GitHub

2. **Add New Site**
   - "Import from Git"
   - Selecciona tu repositorio

3. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Deploy**
   - Tu app estará en `https://tu-app.netlify.app`

### Configuración Adicional
Crea `netlify.toml` en la raíz:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 3️⃣ GitHub Pages

### Pasos:

1. **Instalar gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Actualizar package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://TU_USUARIO.github.io/appjotabe-pretrip-checklist"
   }
   ```

3. **Actualizar vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/appjotabe-pretrip-checklist/',
     // ... resto de config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configurar en GitHub**
   - Repositorio → Settings → Pages
   - Source: "gh-pages" branch
   - Save

## 4️⃣ Railway (Full Stack)

### Para deploy de frontend + backend juntos:

1. **Crear railway.json**
   ```json
   {
     "build": {
       "builder": "NIXPACKS",
       "buildCommand": "npm install && npm run build"
     },
     "deploy": {
       "startCommand": "npm run preview",
       "restartPolicyType": "ON_FAILURE",
       "restartPolicyMaxRetries": 10
     }
   }
   ```

2. **Deploy en Railway**
   - New Project → "Deploy from GitHub repo"
   - Selecciona repositorio
   - Deploy automático

## 🔧 Post-Deploy Checklist

Después del deploy, verifica:

- [ ] La app carga correctamente
- [ ] Login funciona con PINs de prueba
- [ ] Se cargan unidades y choferes
- [ ] Se carga configuración del checklist
- [ ] El envío al webhook funciona
- [ ] Los datos llegan a n8n
- [ ] HTTPS está activo
- [ ] Responsive funciona en móviles

## 🧪 Testing en Producción

1. **Test de Login**
   ```
   PIN Admin: 7777
   PIN Guest: 1234
   PIN User: (de tu Google Sheet)
   ```

2. **Test de Envío**
   - Completa un checklist
   - Verifica en n8n → Executions
   - Revisa Google Sheets

3. **Test de Errores**
   - Intenta con PIN incorrecto
   - Intenta enviar sin datos requeridos
   - Verifica mensajes de error

## 🔐 Seguridad en Producción

1. **HTTPS**
   - Todas las plataformas lo incluyen gratis
   - Vercel/Netlify: automático
   - GitHub Pages: automático

2. **Variables de Entorno**
   - Mueve URLs sensibles a variables de entorno
   - Nunca commitear .env

3. **Rate Limiting**
   - Configurar en n8n si es necesario

## 📊 Monitoreo

### Vercel Analytics
```bash
npm install @vercel/analytics
```

En `main.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

<Analytics />
```

### Logs
- Vercel: Dashboard → Functions → Logs
- Netlify: Dashboard → Functions → Logs
- Railway: Dashboard → Deployments → Logs

## 🚨 Troubleshooting

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Build failed"
- Verifica que todas las dependencias estén en `package.json`
- Revisa TypeScript errors

### Error: "Webhook not working"
- Verifica CORS en n8n
- Verifica que el workflow esté activo
- Revisa la URL del webhook

### Error: "Sheets not loading"
- Verifica que los CSVs sean públicos
- Verifica las URLs en `config.ts`

## 🔄 Actualización

Para actualizar la app desplegada:

```bash
git add .
git commit -m "Actualización: [descripción]"
git push origin main
```

El deploy se actualizará automáticamente en:
- ✅ Vercel
- ✅ Netlify
- ✅ Railway

Para GitHub Pages:
```bash
npm run deploy
```

## 📱 PWA (Opcional)

Para convertir en Progressive Web App:

1. **Instalar Vite PWA**
   ```bash
   npm install -D vite-plugin-pwa
   ```

2. **Configurar en vite.config.ts**
   ```typescript
   import { VitePWA } from 'vite-plugin-pwa'
   
   plugins: [
     react(),
     VitePWA({
       registerType: 'autoUpdate',
       manifest: {
         name: 'Checklist Pre-Viaje JB',
         short_name: 'Checklist JB',
         theme_color: '#1e3a8a'
       }
     })
   ]
   ```

---

**¿Necesitas ayuda?**  
Contacta a Giovanni Servicios IA
