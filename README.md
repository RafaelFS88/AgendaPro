# AgendaPro - Aplicativo de Agendamento para Profissionais

Aplicativo mobile (React Native/Expo) + Backend (Node.js/Express) + Banco de Dados (PostgreSQL/Aiven) para profissionais gerenciarem agenda, clientes, serviços e pagamentos.

## 📱 Funcionalidades

- **Autenticação**: Login, cadastro e modo demonstração
- **Agenda**: Visualização por dia, marcação de atendimentos
- **Clientes**: CRUD completo com histórico de atendimentos
- **Serviços**: CRUD com preço e duração
- **Hoje**: Resumo do dia com próximos atendimentos
- **Pagamentos**: Controle de recebidos/pendentes, geração de Pix
- **Lembretes**: Envio de lembretes via WhatsApp

## 🏗️ Arquitetura

```
AgendaPro/
├── frontend/          # React Native + Expo Router
│   ├── src/
│   │   ├── app/       # Rotas (file-based routing)
│   │   ├── components/
│   │   ├── context/   # React Context (Auth + App state)
│   │   ├── lib/       # Utils, API client
│   │   ├── screens/   # Telas
│   │   └── data/      # Dados de exemplo
│   └── package.json
├── backend/           # Node.js + Express
│   ├── src/
│   │   ├── config/    # Database config
│   │   ├── models/    # Data models
│   │   ├── routes/    # API routes
│   │   └── middleware/
│   ├── src/database/schema.sql
│   └── package.json
└── README.md
```

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- PostgreSQL (Aiven ou local)
- Expo CLI (`npm install -g expo-cli`)

### 1. Banco de Dados (Aiven PostgreSQL)

1. Crie uma conta no [Aiven](https://aiven.io/) ou use outro provedor PostgreSQL
2. Crie um banco chamado `agendapro`
3. Execute o schema SQL:
```bash
psql "postgresql://user:pass@host:port/agendapro" -f backend/src/database/schema.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edite .env com suas credenciais do banco
npm install
npm run dev
```

O backend roda em `http://localhost:3000`
- Health check: `http://localhost:3000/health`

### 3. Frontend

```bash
cd frontend
npm install
npx expo start
```

No terminal do Expo, pressione:
- `a` para Android
- `i` para iOS
- `w` para Web

### 4. Configurar URL da API (Frontend)

Edite `frontend/src/lib/api.js` e altere `API_BASE` se necessário:
```js
const API_BASE = __DEV__ ? 'http://SEU_IP_LOCAL:3000/api' : 'https://sua-api-producao.com/api';
```

Para descobrir seu IP local: `ifconfig | grep inet` (Linux/Mac) ou `ipconfig` (Windows).

## 📚 API Endpoints

### Auth
- `POST /api/auth/register` - Cadastro
- `POST /api/auth/login` - Login
- `POST /api/auth/demo` - Login demo
- `GET /api/auth/me` - Usuário atual

### Clients
- `GET /api/clients` - Listar
- `GET /api/clients/:id` - Buscar
- `POST /api/clients` - Criar
- `PUT /api/clients/:id` - Atualizar
- `DELETE /api/clients/:id` - Excluir

### Services
- `GET /api/services` - Listar
- `GET /api/services/:id` - Buscar
- `POST /api/services` - Criar
- `PUT /api/services/:id` - Atualizar
- `DELETE /api/services/:id` - Excluir

### Appointments
- `GET /api/appointments` - Listar todos
- `GET /api/appointments/date/:date` - Por data (YYYY-MM-DD)
- `GET /api/appointments/upcoming?days=2` - Próximos
- `GET /api/appointments/stats` - Estatísticas
- `GET /api/appointments/:id` - Buscar
- `POST /api/appointments` - Criar
- `PATCH /api/appointments/:id` - Atualizar
- `DELETE /api/appointments/:id` - Excluir

## 🔐 Autenticação

Todas as rotas (exceto auth) requerem header:
```
Authorization: Bearer <JWT_TOKEN>
```

## 📦 Deploy

### Backend (ex: Railway, Render, Fly.io)
1. Configure variáveis de ambiente
2. Execute migrations/schema
3. `npm start`

### Frontend (EAS Build)
```bash
cd frontend
npm install -g eas-cli
eas build --platform all
```

### Database
- Use Aiven, Neon, Supabase ou RDS
- Configure SSL (`rejectUnauthorized: false`)

## 🛠️ Tecnologias

**Frontend:**
- React Native 0.76 / Expo 51
- Expo Router (file-based routing)
- React Context + Hooks
- AsyncStorage (sessão)
- Expo Vector Icons

**Backend:**
- Node.js + Express
- PostgreSQL (pg)
- JWT (jsonwebtoken)
- Bcrypt (senhas)
- Dotenv

**Database:**
- PostgreSQL 15+
- UUID (uuid-ossp)

## 📝 Licença

MIT