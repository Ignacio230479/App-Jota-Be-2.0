// Configuración de la aplicación
export const config = {
  // URL del webhook de n8n (Railway)
  webhookUrl: 'https://primary-production-e953.up.railway.app/webhook/Aplicacion_mobil',
  
  // URLs de Google Sheets (CSV públicos)
  sheets: {
    unidades: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTROf3uSKgOTiGU66iyY0_EhZFziw_QqrXTURSdTqsAV2dW1nHe70xSEPmHRYt3Vz0wlgFmZ7ldwNWj/pub?gid=1803304221&single=true&output=csv',
    choferes: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTROf3uSKgOTiGU66iyY0_EhZFziw_QqrXTURSdTqsAV2dW1nHe70xSEPmHRYt3Vz0wlgFmZ7ldwNWj/pub?gid=1632634501&single=true&output=csv',
    checklistConfig: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTROf3uSKgOTiGU66iyY0_EhZFziw_QqrXTURSdTqsAV2dW1nHe70xSEPmHRYt3Vz0wlgFmZ7ldwNWj/pub?gid=1758709149&single=true&output=csv',
  },
  
  // Configuración de roles y PINs especiales
  auth: {
    adminPin: '7777',
    guestPin: '1234',
  },
};

export default config;
