# 🎨 Projeto Get Stock - Frontend

Interface web moderna para sistema de gerenciamento de estoque de produtos automotivos.

## 🚀 Tecnologias

- **HTML5** - Estrutura
- **CSS3** - Estilização (variáveis CSS, gradientes, animações)
- **JavaScript Vanilla** - Lógica e interatividade
- **Fetch API** - Comunicação com backend
- **LocalStorage** - Persistência de sessão
- **Google Fonts** - Tipografia (Inter, Russo One)

## 📁 Estrutura

```
frontend/
├── index.html         # Página principal (produtos + admin)
├── login.html         # Tela de login
├── register.html      # Cadastro
├── verify.html        # Verificação de código
├── cart.html          # Carrinho de compras
├── history.html       # Histórico de pedidos
├── app.js            # Lógica principal
├── style.css         # Estilos globais
├── config.js         # Configuração da API (CRIAR)
└── public/
    └── uploads/      # Imagens dos produtos
```

## ⚙️ Configuração

### 1. Configurar URL da API

Crie arquivo `config.js` na raiz:

```javascript
// Configuração da API Backend
const API_URL = 'http://localhost:5000';  // Desenvolvimento local

// Para produção, substitua pela URL do seu backend:
// const API_URL = 'https://sua-api.railway.app';
// const API_URL = 'https://sua-api.vercel.app';
```

### 2. Atualizar Chamadas de API

Em todos os arquivos HTML, adicione antes do script principal:

```html
<script src="config.js"></script>
<script>
    // Use API_URL nas chamadas fetch
    fetch(`${API_URL}/produto`)
    fetch(`${API_URL}/verifica`, ...)
    // etc...
</script>
```

### 3. Executar Localmente

#### Opção 1: Live Server (VS Code)
```bash
# Instalar extensão Live Server no VS Code
# Clicar com botão direito em index.html → Open with Live Server
```

#### Opção 2: Python HTTP Server
```bash
python -m http.server 8080
# Acesse: http://localhost:8080
```

#### Opção 3: Node.js http-server
```bash
npx http-server -p 8080
```

## 🎨 Design

### Tema
- **Background**: Gradiente escuro (#0a0e27 → #1a1f3a)
- **Primário**: Sport Red (#e63946)
- **Accent**: Neon Cyan (#00d1ff)
- **Texto**: Off-white (#e9eef5)

### Fontes
- **Títulos**: Russo One (bold, impactante)
- **Corpo**: Inter (clean, moderna)

### Componentes
- Cards com gradiente e sombras
- Botões com hover lift effect
- Inputs com foco neon
- Modal responsivo
- Grid adaptativo de produtos

## 📱 Páginas

### index.html - Principal
- **Modo Usuário**: Grid de produtos, carrinho, busca
- **Modo Admin**: CRUD completo, Dashboard analytics, visualização como usuário

### login.html
- Login com email/senha
- JWT token + persistência 24h
- Auto-redirect se já logado

### register.html + verify.html
- Cadastro com envio de código
- Verificação em duas etapas

### cart.html
- Lista de itens no carrinho
- Cálculo de total
- Finalizar compra (gera PDF)

### history.html
- Histórico de pedidos do usuário
- Detalhes de cada compra

## 🔐 Autenticação

### Fluxo
1. Login → Recebe JWT token
2. Token salvo em `localStorage` e `sessionStorage`
3. Token enviado em todas as requisições:
   ```javascript
   headers: {
       'Authorization': `Bearer ${token}`
   }
   ```

### Verificação de Permissões
```javascript
// Verificar se é admin
const status = localStorage.getItem('userStatus');
if (status === '2') {
    // Mostrar painel admin
}
```

## 🚀 Deploy

### Opção 1: Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel

# Ou via GitHub: conecte repo no painel Vercel
```

**vercel.json** (criar na raiz):
```json
{
  "version": 2,
  "builds": [
    {
      "src": "**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

### Opção 2: Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod

# Ou drag-and-drop no painel: https://app.netlify.com/drop
```

### Opção 3: GitHub Pages

```bash
# Ative Pages no repositório
# Settings → Pages → Source: main branch

# URL será: https://seu-usuario.github.io/projeto-frontend
```

## 🔗 Integração Backend

### 1. Configurar CORS no Backend

Certifique-se que o backend aceita requests do frontend:

```python
# Backend: app.py
CORS(app, origins=[
    "http://localhost:8080",
    "https://seu-frontend.vercel.app",
    "https://seu-frontend.netlify.app"
])
```

### 2. Atualizar config.js

```javascript
const API_URL = 'https://seu-backend.railway.app';
```

### 3. Testar Conexão

Abra o console do navegador (F12) e verifique:
- ✅ Requests retornam 200
- ❌ CORS errors? Adicione origem no backend
- ❌ 404? Verifique URL da API

## 📊 Funcionalidades

### Usuário Normal
- ✅ Visualizar produtos
- ✅ Adicionar ao carrinho
- ✅ Finalizar compra
- ✅ Ver histórico
- ✅ Baixar notas fiscais (PDF)

### Admin
- ✅ Gerenciar produtos (CRUD)
- ✅ Upload de imagens
- ✅ Dashboard com métricas:
  - Total de vendas
  - Produtos mais vendidos
  - Estoque baixo
  - Receita por produto
- ✅ Visualizar como usuário

## 🎯 Variáveis de Ambiente (Produção)

Configure no painel de deploy:

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `API_URL` | `https://sua-api.railway.app` | URL do backend |

**Netlify/Vercel**: Use variáveis de ambiente e build plugins para injetar `API_URL` no build.

## 🐛 Troubleshooting

### Erro CORS
```
Access to fetch has been blocked by CORS policy
```
**Solução**: Adicione a URL do frontend no CORS do backend.

### Token Expirado
```
{"msg": "Token has expired"}
```
**Solução**: Faça logout e login novamente. Token válido por 24h.

### Imagens não carregam
```
404 on /static/uploads/...
```
**Solução**: 
1. Verifique se o backend está retornando URLs absolutas
2. Configure proxy reverso ou CORS para `/static`

### API URL não definida
```
config.js:1 Uncaught ReferenceError: API_URL is not defined
```
**Solução**: Crie arquivo `config.js` com a configuração da API.

## 📱 Responsividade

- ✅ Desktop (1920px+)
- ✅ Laptop (1366px)
- ✅ Tablet (768px)
- ✅ Mobile (420px)

### Breakpoints CSS
```css
@media (max-width: 640px) { /* Mobile */ }
@media (max-width: 420px) { /* Small Mobile */ }
```

## 🎨 Personalização

### Mudar Cores

Edite variáveis CSS em `style.css`:
```css
:root {
    --primary: #e63946;    /* Vermelho esportivo */
    --accent: #00d1ff;     /* Cyan neon */
    --bg: #0a0e27;         /* Fundo escuro */
    /* ... */
}
```

### Mudar Fonte

```css
@import url('https://fonts.googleapis.com/css2?family=SuaFonte&display=swap');

body {
    font-family: 'SuaFonte', sans-serif;
}
```

## 📄 Licença

Projeto acadêmico - Frameworks Web

---

## 🔗 Links Úteis

- **Backend Repo**: [Link para repo backend]
- **API Docs**: Ver README do backend
- **Design**: Tema dark com acentos neon
