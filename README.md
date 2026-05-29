# 🛒 ShopCart — E-Commerce com Carrinho de Compras

Aplicação de e-commerce focada em carrinho de compras, desenvolvida com **React + Vite** no frontend e **Node.js + Express + MongoDB** no backend.

---

## 👨‍💻 Autores

| Nome |
|------|
| Lemos Gomes Luis |
| João Mbiavanga |
| Vicente Barato |
| Garcia Mbala Domingos |

---

## 🚀 Tecnologias

- **Frontend:** React 18, Vite, Context API, React Router DOM
- **Backend:** Node.js, Express.js
- **Banco de Dados:** MongoDB + Mongoose
- **Estilização:** CSS puro (custom design)

---

## 📁 Estrutura do Projeto

```
ecommerce/
├── frontend/          # React + Vite
│   ├── src/
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── pages/        # Páginas da aplicação
│   │   ├── context/      # Contexto do carrinho
│   │   └── hooks/        # Custom hooks
│   └── ...
├── backend/           # Node.js + Express
│   ├── models/        # Modelos MongoDB
│   ├── routes/        # Rotas da API
│   ├── controllers/   # Lógica de negócio
│   └── middleware/    # Middlewares
└── README.md
```

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- Node.js 18+
- MongoDB instalado localmente **ou** conta no [MongoDB Atlas](https://www.mongodb.com/atlas)
- npm ou yarn

---

### 1. Clonar o Repositório

```bash
git clone https://github.com/SEU_USUARIO/shopcart-ecommerce.git
cd shopcart-ecommerce
```

---

### 2. Configurar o Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env` dentro da pasta `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopcart
# OU se usar MongoDB Atlas:
# MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/shopcart
```

Iniciar o servidor:

```bash
npm run dev
```

O backend estará rodando em: `http://localhost:5000`

---

### 3. Popular o Banco com Produtos (Seed)

```bash
cd backend
node seed.js
```

---

### 4. Configurar o Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend estará em: `http://localhost:5173`

---

## 🌐 Deploy no GitHub Pages / Vercel / Render

### Frontend (Vercel)
1. Faça push do projeto para o GitHub
2. Acesse [vercel.com](https://vercel.com) → Import Project
3. Selecione a pasta `frontend/`
4. Adicione a variável de ambiente: `VITE_API_URL=https://seu-backend.render.com`

### Backend (Render)
1. Acesse [render.com](https://render.com) → New Web Service
2. Selecione a pasta `backend/`
3. Comando de start: `node server.js`
4. Adicione a variável: `MONGO_URI=sua_string_atlas`

---

## 🛍️ Funcionalidades

- [x] Listagem de produtos
- [x] Adicionar produto ao carrinho
- [x] Remover produto do carrinho
- [x] Alterar quantidade no carrinho
- [x] Cálculo automático do total
- [x] Persistência do carrinho (localStorage)
- [x] API REST completa (produtos e pedidos)
- [x] Seed de dados para testes

---

## 📄 Licença

MIT License © 2024 — Lemos Gomes Luis, João Mbiavanga, Vicente Barato, Garcia Mbala Domingos
