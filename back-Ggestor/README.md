# Backend - Gerenciar Gestor

Backend NestJS completo para sistema de gerenciamento de projetos.

## 🚀 Tecnologias

- Node.js v22
- NestJS (última versão)
- Prisma ORM 5.19.1
- PostgreSQL
- JWT Authentication
- Swagger

## 📋 Pré-requisitos

- Node.js v22 instalado
- PostgreSQL instalado e rodando
- Banco de dados `gerenciar-gestor` criado

## 🔧 Instalação

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar variáveis de ambiente:**
Crie um arquivo `.env` na raiz do projeto com:
```
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-gestor?schema=public"
JWT_SECRET="sua-chave-secreta-jwt-super-segura-aqui-mude-em-producao"
JWT_EXPIRES_IN="24h"
PORT=3000
```

3. **Gerar Prisma Client:**
```bash
npm run prisma:generate
```

4. **Executar migrations:**
```bash
npm run prisma:migrate
```

5. **Executar seed (cria usuário diretor padrão):**
```bash
npm run prisma:seed
```

## 🏃 Executar

**Desenvolvimento:**
```bash
npm run start:dev
```

**Produção:**
```bash
npm run build
npm run start:prod
```

## 📚 Documentação

Após iniciar o servidor, acesse:
- Swagger: http://localhost:3000/api

## 🔐 Credenciais Padrão

Após executar o seed, use:
- **Email:** diretor@admin.com
- **Senha:** 123456

## 📝 Endpoints

### Autenticação
- `POST /auth/login` - Login

### Usuários (Apenas Diretor)
- `POST /users` - Criar usuário
- `GET /users` - Listar usuários
- `GET /users/:id` - Buscar usuário
- `PATCH /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Remover usuário

### Projetos
- `POST /projects` - Criar projeto (Diretor)
- `GET /projects` - Listar projetos (Diretor vê todos, Gerente vê apenas os seus)
- `GET /projects/:id` - Buscar projeto
- `PATCH /projects/:id` - Atualizar projeto (Diretor)
- `DELETE /projects/:id` - Remover projeto (Diretor)

### Solicitações de Troca
- `POST /change` - Criar solicitação (Gerente)
- `GET /change/status/:status` - Listar por status (Diretor)
- `GET /change/gerente` - Listar do gerente autenticado
- `PATCH /change/:id/approve` - Aprovar (Diretor)
- `PATCH /change/:id/reject` - Reprovar (Diretor)

## 🔒 Autenticação

Todos os endpoints (exceto `/auth/login`) requerem autenticação JWT.

No header da requisição:
```
Authorization: Bearer <token>
```

## 📦 Scripts Disponíveis

- `npm run build` - Compilar
- `npm run start:dev` - Desenvolvimento com hot-reload
- `npm run start:prod` - Produção
- `npm run prisma:generate` - Gerar Prisma Client
- `npm run prisma:migrate` - Executar migrations
- `npm run prisma:seed` - Executar seed
- `npm run prisma:studio` - Abrir Prisma Studio




