# 🐾 PetMatch — Adoção Responsável de Animais

> Conectamos corações e patinhas. Encontre seu melhor amigo com base na sua personalidade!

## O Problema

Milhares de animais aguardam por um lar no Brasil, enquanto muitas pessoas sonham em adotar, mas não sabem por onde começar. O PetMatch resolve isso com um matching inteligente entre adotantes e protetores.

## Funcionalidades

- **Tinder de adoção**: Deslize para encontrar pets compatíveis com seu perfil
- **Algoritmo de matching**: Score de compatibilidade baseado em estilo de vida, espaço, crianças, outros pets
- **Chat com protetores**: Converse diretamente com ONGs e protetores
- **Agendamento de visitas**: Marque encontros presenciais
- **Cadastro de animais**: Protetores podem anunciar pets para adoção
- **Autenticação**: Cadastro e login com sessão segura
- **Modo offline**: Funciona sem servidor usando dados locais

## Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Front-end | React 19, TypeScript, Tailwind CSS 4, Vite 6 |
| Back-end | Node.js, Express 4 |
| Banco de Dados | MySQL com mysql2 |
| Autenticação | express-session + bcryptjs |
| Segurança | helmet, express-rate-limit, express-validator |
| Deploy | Render + Railway |
| Ícones | Lucide React |
| Animações | Motion |

## Estrutura do Projeto

```
petmatch/
├── src/                  # Front-end React
│   ├── components/       # Componentes React
│   ├── api.js            # Cliente HTTP para API
│   ├── App.tsx           # Componente principal
│   ├── data.ts           # Dados mockados e algoritmo de match
│   ├── types.ts          # Tipos TypeScript
│   ├── index.css         # Estilos globais com Tailwind
│   └── main.tsx          # Entry point
├── backend/              # API Express
│   └── src/
│       ├── routes/       # Rotas da API
│       ├── middleware/   # Auth e validação
│       ├── db.js         # Conexão MySQL
│       └── server.js     # Servidor Express
├── database/             # Migrations SQL
│   ├── migrate.js        # Script de migração
│   └── migrations/       # Arquivos .sql
├── index.html
├── package.json
├── vite.config.ts
└── .env.example
```

## Como Executar Localmente

### Pré-requisitos

- Node.js 18+
- MySQL 8+ rodando
- npm

### Passos

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/petmatch.git
cd petmatch

# 2. Instalar dependências do front-end
npm install

# 3. Instalar dependências do back-end
cd backend && npm install && cd ..

# 4. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais MySQL

# 5. Criar banco de dados
npm run db:migrate

# 6. Iniciar em modo desenvolvimento (front-end + back-end)
npm run dev
```

Front-end: http://localhost:3000
Back-end: http://localhost:3001
API health check: http://localhost:3001/api/health

### Rodar apenas front-end (modo offline)

```bash
npm run dev:frontend
```

## Deploy

### Back-end no Render

1. Crie um serviço Web no Render
2. Conecte ao repositório GitHub
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
4. Defina as variáveis de ambiente no Render

### Banco no Railway

1. Crie um projeto MySQL no Railway
2. Copie a string de conexão
3. Configure as variáveis DB_* no Render

## API Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/register` | Cadastro de usuário |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Dados da sessão atual |
| PUT | `/api/auth/profile` | Atualizar perfil |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/pets` | Listar todos os pets |
| GET | `/api/pets/:id` | Detalhe de um pet |
| POST | `/api/pets` | Cadastrar pet (protetor) |
| GET | `/api/pets/my/list` | Meus pets (protetor) |
| DELETE | `/api/pets/:id` | Remover pet (protetor) |
| POST | `/api/matches` | Like/dislike |
| GET | `/api/matches/liked` | Pets que dei like |
| GET | `/api/matches/disliked` | Pets que passei |
| DELETE | `/api/matches/reset` | Resetar matches |
| GET | `/api/chats` | Listar chats |
| GET | `/api/chats/:id/messages` | Mensagens do chat |
| POST | `/api/chats/:id/messages` | Enviar mensagem |
| GET | `/api/appointments` | Listar visitas |
| POST | `/api/appointments` | Agendar visita |
| PATCH | `/api/appointments/:id` | Atualizar visita |

## Banco de Dados

### Tabelas (8)

- `users` — Usuários (adotantes e protetores)
- `pets` — Animais disponíveis para adoção
- `pet_temperaments` — Temperamentos do pet (N:N)
- `pet_socialized` — Socialização do pet (N:N)
- `matches` — Likes/dislikes dos usuários
- `chats` — Conversas entre adotante e protetor
- `chat_messages` — Mensagens do chat
- `appointments` — Agendamentos de visita

### Exemplo de query com JOIN

```sql
SELECT u.name AS adotante, p.name AS pet, a.date, a.time, a.status
FROM appointments a
JOIN users u ON u.id = a.user_id
JOIN pets p ON p.id = a.pet_id
WHERE a.status = 'confirmed';
```

## Equipe

- [Seu Nome] — Desenvolvimento Full-stack
- [Nome do colega] — [Função]
- [Nome do colega] — [Função]

## Licença

Este projeto está sob a licença MIT.
