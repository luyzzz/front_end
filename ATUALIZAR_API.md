# 🔧 Atualizar URLs da API no Frontend

Após fazer deploy do backend, você precisa atualizar as chamadas de API em todos os arquivos HTML do frontend.

## ✅ Solução Fácil: Usar config.js

Todos os arquivos HTML já devem importar `config.js`:

```html
<script src="config.js"></script>
```

Então, basta editar **apenas 1 arquivo**: `config.js`

```javascript
const API_URL = 'https://sua-api-backend.railway.app';
```

---

## 📝 Arquivos que usam a API

### ✅ JÁ IMPORTAM config.js

Se você adicionar `<script src="config.js"></script>` no topo de cada arquivo, todos usarão automaticamente `API_URL`.

### 📋 Lista de arquivos para verificar:

1. **index.html** - Produtos, Admin, Dashboard
2. **login.html** - Login
3. **register.html** - Cadastro
4. **verify.html** - Verificação de código
5. **cart.html** - Carrinho e checkout
6. **history.html** - Histórico de pedidos

---

## 🔍 Como Atualizar

### Passo 1: Adicione config.js em TODOS os HTML

No **início** de cada arquivo HTML (após `<head>`), adicione:

```html
<script src="config.js"></script>
```

### Passo 2: Use API_URL em todos os fetch()

Substitua URLs hardcoded por `API_URL`:

**❌ Antes:**
```javascript
fetch('http://localhost:5000/produto')
fetch('/verifica', ...)
```

**✅ Depois:**
```javascript
fetch(`${API_URL}/produto`)
fetch(`${API_URL}/verifica`, ...)
```

---

## 📄 Exemplos de Substituição

### index.html

```javascript
// Carregar produtos
fetch(`${API_URL}/produto`)

// Criar produto
fetch(`${API_URL}/produto`, { method: 'POST', ... })

// Atualizar produto
fetch(`${API_URL}/produto/${id}`, { method: 'PUT', ... })

// Deletar produto
fetch(`${API_URL}/produto/${id}`, { method: 'DELETE', ... })

// Admin stats
fetch(`${API_URL}/admin/stats`)

// Checkout
fetch(`${API_URL}/checkout`, { method: 'POST', ... })

// User info
fetch(`${API_URL}/me`)
```

### login.html

```javascript
fetch(`${API_URL}/verifica`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
})
```

### register.html

```javascript
fetch(`${API_URL}/send-code`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
})
```

### verify.html

```javascript
fetch(`${API_URL}/verify-code`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code, nome, senha })
})
```

### cart.html

```javascript
fetch(`${API_URL}/checkout`, {
    method: 'POST',
    body: formData
})
```

### history.html

```javascript
fetch(`${API_URL}/historico`, {
    headers: {
        'Authorization': `Bearer ${token}`
    }
})
```

---

## 🚀 Script Automatizado (Opcional)

Se quiser automatizar a adição de `config.js`, crie um script PowerShell:

```powershell
# add_config_import.ps1
$files = @(
    "index.html",
    "login.html", 
    "register.html",
    "verify.html",
    "cart.html",
    "history.html"
)

foreach ($file in $files) {
    $content = Get-Content $file -Raw
    if ($content -notmatch '<script src="config.js"></script>') {
        $content = $content -replace '<head>', "<head>`n    <script src=`"config.js`"></script>"
        Set-Content $file $content
        Write-Host "✅ Adicionado config.js em $file" -ForegroundColor Green
    } else {
        Write-Host "⏭️  $file já tem config.js" -ForegroundColor Yellow
    }
}
```

---

## ✅ Checklist Final

### Antes do Deploy

- [ ] Criei `config.js` na raiz do frontend
- [ ] Adicionei `<script src="config.js"></script>` em todos os HTML
- [ ] Substitui URLs hardcoded por `${API_URL}`
- [ ] Testei localmente com backend local
- [ ] Commit e push das mudanças

### Depois do Deploy Backend

- [ ] Copiei URL do backend (Railway/Vercel)
- [ ] Atualizei `config.js` com URL de produção
- [ ] Commit e push
- [ ] Frontend fez redeploy automático
- [ ] Testei no navegador
- [ ] Não há erros CORS no console

### Depois do Deploy Frontend

- [ ] Copiei URL do frontend (Vercel)
- [ ] Configurei CORS no backend
- [ ] Redeploy do backend
- [ ] Login funciona
- [ ] Produtos carregam

---

## 🔒 CORS no Backend

No arquivo `app.py` do backend:

```python
from flask_cors import CORS

CORS(app, origins=[
    "http://localhost:8080",                      # Local
    "https://projeto-frontend.vercel.app",        # Produção
    "https://projeto-frontend-*.vercel.app"       # Preview deploys
])
```

---

## 🐛 Debug

### Ver chamadas de API no navegador

1. Abra site → F12 → Network
2. Recarregue página
3. Veja requests para o backend
4. Status 200 = OK
5. Status 0 ou CORS error = Configure CORS

### Console Errors

```javascript
// Ver se API_URL está definido
console.log('API_URL:', API_URL);

// Ver se token está sendo enviado
console.log('Token:', localStorage.getItem('token'));
```

---

## 📊 Estrutura Final

```
frontend/
├── config.js              ← Configure APENAS isto!
├── index.html            ← Usa ${API_URL}
├── login.html            ← Usa ${API_URL}
├── register.html         ← Usa ${API_URL}
├── verify.html           ← Usa ${API_URL}
├── cart.html             ← Usa ${API_URL}
├── history.html          ← Usa ${API_URL}
└── ...
```

---

**✨ Pronto! Com config.js configurado, todas as páginas usarão a URL correta automaticamente.**
