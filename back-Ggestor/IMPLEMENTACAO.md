# 📋 Guia de Implementação - Backend NestJS

Este guia contém todos os passos necessários para implementar e executar o backend completo.

## 🚀 Passo a Passo de Implementação

### 1. Pré-requisitos

Certifique-se de ter instalado:
- **Node.js v22** (ou superior)
- **PostgreSQL** (rodando localmente)
- **npm** ou **yarn**

### 2. Configurar Banco de Dados

1. **Criar banco de dados:**
```sql
CREATE DATABASE "gerenciar-gestor";
```

2. **Verificar conexão:**
Certifique-se de que o PostgreSQL está rodando e acessível em `localhost:5432`

### 3. Instalar Dependências

```bash
cd back-Ggestor
npm install
```

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz da pasta `back-Ggestor` com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-gestor?schema=public"
JWT_SECRET="sua-chave-secreta-jwt-super-segura-aqui-mude-em-producao"
JWT_EXPIRES_IN="24h"
PORT=3000
```

**⚠️ IMPORTANTE:** 
- Ajuste `postgres:1104` para suas credenciais do PostgreSQL
- Em produção, use uma `JWT_SECRET` forte e segura

### 5. Gerar Prisma Client

```bash
npm run prisma:generate
```

Este comando gera o cliente Prisma baseado no schema.

### 6. Executar Migrations

```bash
npm run prisma:migrate
```

Este comando:
- Cria todas as tabelas no banco de dados
- Aplica o schema do Prisma
- Cria os enums e relacionamentos

### 7. Executar Seed (Criar Usuário Diretor Padrão)

```bash
npm run prisma:seed
```

Este comando cria o usuário diretor padrão:
- **Email:** diretor@admin.com
- **Senha:** 123456

### 8. Iniciar Servidor

**Desenvolvimento (com hot-reload):**
```bash
npm run start:dev
```

**Produção:**
```bash
npm run build
npm run start:prod
```

O servidor estará rodando em `http://localhost:3000`

### 9. Acessar Documentação Swagger

Após iniciar o servidor, acesse:
- **Swagger UI:** http://localhost:3000/api

## 📚 Estrutura do Projeto

```
back-Ggestor/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   └── seed.ts            # Seed para dados iniciais
├── src/
│   ├── auth/              # Módulo de autenticação
│   │   ├── guards/        # Guards JWT e Roles
│   │   ├── strategies/    # Estratégia JWT
│   │   ├── decorators/    # Decorators (Public, Roles, CurrentUser)
│   │   └── dto/           # DTOs de autenticação
│   ├── users/             # Módulo de usuários
│   ├── projects/          # Módulo de projetos
│   ├── change-requests/   # Módulo de solicitações de troca
│   ├── prisma/            # Módulo Prisma (serviço global)
│   ├── app.module.ts      # Módulo principal
│   └── main.ts            # Arquivo de inicialização
├── .env                   # Variáveis de ambiente (criar manualmente)
├── package.json
└── tsconfig.json
```

## 🔐 Autenticação

### Login

**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "nome": "Diretor Admin",
    "email": "diretor@admin.com",
    "cargo": "DIRETOR",
    "criadoEm": "2024-01-01T00:00:00.000Z"
  }
}
```

### Usar Token

Para todas as requisições autenticadas, adicione no header:
```
Authorization: Bearer <token>
```

## 📝 Endpoints Principais

### Usuários (Apenas Diretor)
- `POST /users` - Criar usuário
- `GET /users` - Listar todos
- `GET /users/:id` - Buscar por ID
- `PATCH /users/:id` - Atualizar
- `DELETE /users/:id` - Remover

### Projetos
- `POST /projects` - Criar (Diretor)
- `GET /projects` - Listar (Diretor vê todos, Gerente vê apenas os seus)
- `GET /projects/:id` - Buscar por ID
- `PATCH /projects/:id` - Atualizar (Diretor)
- `DELETE /projects/:id` - Remover (Diretor)

### Solicitações de Troca
- `POST /change` - Criar (Gerente)
- `GET /change/status/:status` - Listar por status (Diretor)
- `GET /change/gerente` - Listar do gerente autenticado
- `PATCH /change/:id/approve` - Aprovar (Diretor)
- `PATCH /change/:id/reject` - Reprovar (Diretor)

## 🔧 Scripts Disponíveis

- `npm run build` - Compilar TypeScript
- `npm run start:dev` - Desenvolvimento com hot-reload
- `npm run start:prod` - Produção
- `npm run prisma:generate` - Gerar Prisma Client
- `npm run prisma:migrate` - Executar migrations
- `npm run prisma:seed` - Executar seed
- `npm run prisma:studio` - Abrir Prisma Studio (interface visual do banco)

## ⚠️ Troubleshooting

### Erro de conexão com banco
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no `.env`
- Teste a conexão manualmente

### Erro "Prisma Client not generated"
```bash
npm run prisma:generate
```

### Erro "Table does not exist"
```bash
npm run prisma:migrate
```

### Resetar banco de dados
```bash
npx prisma migrate reset
npm run prisma:seed
```

## 🎯 Próximos Passos

Após o backend estar rodando:

1. **Testar endpoints via Swagger:** http://localhost:3000/api
2. **Verificar se o frontend está configurado** para usar `http://localhost:3000`
3. **Testar login** com as credenciais do seed
4. **Criar usuários** via API (como diretor)
5. **Criar projetos** e testar fluxo completo

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs do servidor
2. Confira o console do navegador (se testando via frontend)
3. Use o Prisma Studio para verificar dados no banco: `npm run prisma:studio`




