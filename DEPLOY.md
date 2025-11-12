# 🚀 Deploy Frontend - Guia Rápido

## Opção 1: Vercel (Recomendado - Mais Rápido)

### Via GitHub (Automático)
1. **Push este repositório para GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial frontend commit"
   git remote add origin https://github.com/seu-usuario/projeto-frontend.git
   git push -u origin main
   ```

2. **Conectar no Vercel**
   - Acesse: https://vercel.com/new
   - Clique em "Import Git Repository"
   - Selecione o repositório do frontend
   - **Framework Preset**: Other (ou None)
   - **Build Command**: (deixe vazio)
   - **Output Directory**: (deixe vazio ou `.`)
   - Clique em "Deploy"

3. **Configurar URL da API**
   - Após deploy, edite `config.js`
   - Substitua `API_URL` pela URL do backend
   - Commit e push (auto-redeploy)

### Via CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Produção
vercel --prod
```

---

## Opção 2: Netlify (Alternativa)

### Via Drag & Drop
1. Acesse: https://app.netlify.com/drop
2. Arraste a pasta do frontend
3. Aguarde deploy
4. Configure `config.js` com URL do backend

### Via CLI
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Produção
netlify deploy --prod
```

---

## Opção 3: GitHub Pages (Grátis)

1. **Push para GitHub** (veja passo 1 da Vercel)

2. **Ativar Pages**
   - Repositório → Settings → Pages
   - Source: `main` branch
   - Folder: `/ (root)`
   - Save

3. **Configurar API**
   - Edite `config.js` com URL do backend
   - Commit e push

4. **URL**: `https://seu-usuario.github.io/projeto-frontend`

---

## ⚠️ IMPORTANTE: Configurar Backend

Depois de fazer deploy do frontend, **CONFIGURE CORS NO BACKEND**:

### Backend (app.py):
```python
from flask_cors import CORS

# Adicione a URL do seu frontend
CORS(app, origins=[
    "http://localhost:8080",
    "https://seu-projeto.vercel.app",     # ← Sua URL Vercel
    "https://seu-projeto.netlify.app",    # ← Sua URL Netlify
    "https://seu-usuario.github.io"       # ← Sua URL GitHub Pages
])
```

Commit e redeploy o backend!

---

## 📝 Checklist Deploy

- [ ] Backend já está no ar (Railway/Vercel)
- [ ] Copiei URL do backend
- [ ] Atualizei `config.js` com URL do backend
- [ ] Fiz commit das mudanças
- [ ] Fiz deploy do frontend
- [ ] Configurei CORS no backend com URL do frontend
- [ ] Testei login no site
- [ ] Testei carregar produtos
- [ ] Tudo funcionando! 🎉

---

## 🧪 Testar Depois do Deploy

1. Abra seu site: `https://seu-projeto.vercel.app`
2. Pressione **F12** (DevTools)
3. Vá na aba **Console**
4. Deve carregar produtos sem erros CORS
5. Tente fazer login
6. Se der erro CORS:
   - Adicione URL no backend
   - Redeploy backend
   - Limpe cache (Ctrl+Shift+R)

---

## 🐛 Erros Comuns

### ❌ CORS Error
```
Access to fetch at 'https://backend...' from origin 'https://frontend...'
has been blocked by CORS policy
```
**Solução**: Configure CORS no backend (veja acima)

### ❌ API_URL is not defined
**Solução**: Certifique-se que `config.js` está sendo carregado:
```html
<!-- Adicione em TODOS os arquivos HTML antes dos outros scripts -->
<script src="config.js"></script>
```

### ❌ 404 on images
**Solução**: Imagens devem estar na pasta `public/uploads/` do frontend

---

## 📊 URLs Exemplo

| Plataforma | URL |
|------------|-----|
| Vercel | `https://projeto-get-stock.vercel.app` |
| Netlify | `https://projeto-get-stock.netlify.app` |
| GitHub Pages | `https://seu-usuario.github.io/projeto-frontend` |

---

## 🎯 Próximos Passos

1. ✅ Deploy frontend
2. ✅ Atualizar `config.js`
3. ✅ Configurar CORS no backend
4. ✅ Testar integração
5. 🎨 (Opcional) Configurar domínio customizado
6. 📊 (Opcional) Ativar Analytics

---

**Tempo estimado**: 5 minutos ⚡
**Custo**: 🆓 Grátis
