// =====================================================
// CONFIGURAÇÃO DA API BACKEND
// =====================================================

// 🏠 Desenvolvimento Local
const API_URL = 'http://localhost:5000';

// 🚀 Produção - Descomente e substitua pela URL do seu backend:
// const API_URL = 'https://seu-projeto-backend.railway.app';
// const API_URL = 'https://seu-projeto-backend.vercel.app';
// const API_URL = 'https://seu-projeto-backend.onrender.com';

// =====================================================
// INSTRUÇÕES
// =====================================================
// 1. Para desenvolvimento local, deixe como está
// 2. Para produção:
//    a) Faça deploy do backend (Railway/Vercel/Render)
//    b) Copie a URL do backend
//    c) Descomente e cole a URL acima
//    d) Faça deploy do frontend
//
// 3. Certifique-se de configurar CORS no backend para
//    aceitar requests do domínio do frontend!
//
// Exemplo de CORS no backend (app.py):
// CORS(app, origins=[
//     "http://localhost:8080",
//     "https://seu-frontend.vercel.app"
// ])
