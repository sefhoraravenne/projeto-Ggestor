# 🎯 SR Empresas - Sistema de Gerenciamento de Projetos e Gestores

Sistema completo para gerenciamento de projetos, usuários e solicitações de troca de Scrum Masters, desenvolvido com Angular 21 no frontend e NestJS no backend.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura do Sistema](#-arquitetura-do-sistema)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Configuração](#-instalação-e-configuração)
  - [Backend](#1-configuração-do-backend)
  - [Frontend](#2-configuração-do-frontend)
- [Credenciais Padrão](#-credenciais-padrão)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Endpoints da API](#-endpoints-da-api)
- [Regras de Negócio](#-regras-de-negócio)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Documentação Adicional](#-documentação-adicional)

---

## 🎯 Sobre o Projeto

O **SR Empresas** é um sistema de gerenciamento que permite controlar projetos, usuários e solicitações de troca de Scrum Masters. O sistema possui três tipos de usuários com permissões distintas:

- **Diretor**: Possui acesso completo ao sistema, podendo gerenciar usuários, projetos e aprovar/reprovar solicitações de troca.
- **Gerente de Delivery**: Gerencia seus próprios projetos e pode solicitar trocas de Scrum Masters.
- **Scrum Master**: Perfil atribuído a usuários, não possui login no sistema.

---

## ✨ Funcionalidades Principais

### Para Diretores

- ✅ Gerenciar usuários (criar, editar, listar, excluir)
- ✅ Gerenciar projetos (criar, editar, listar, excluir)
- ✅ Visualizar solicitações de troca de Scrum Master (Pendentes, Aprovadas, Reprovadas)
- ✅ Aprovar ou reprovar solicitações de troca
- ✅ Visualizar histórico completo de transferências
- ✅ Upload e gerenciamento de avatares
- ✅ Filtros avançados em todas as listagens

### Para Gerentes de Delivery

- ✅ Visualizar seus projetos
- ✅ Solicitar troca de Scrum Master (com validação de 14 dias entre trocas)
- ✅ Visualizar histórico de suas solicitações
- ✅ Gerenciar avatar pessoal

### Recursos Gerais

- 🔐 Autenticação JWT com proteção de rotas
- 🎨 Interface moderna e responsiva com Tailwind CSS
- 📱 Design mobile-friendly
- 🔔 Notificações em tempo real (SweetAlert2)
- 🕐 Fuso horário configurado para América/São Paulo
- 📊 Dashboard intuitivo para cada tipo de usuário
- 🔍 Sistema de filtros e busca
- 📸 Upload de avatares com preview
- 🎯 Validações em tempo real nos formulários

---

## 🚀 Tecnologias Utilizadas

### Frontend

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **Angular** | 21.0.0 | Framework principal |
| **TypeScript** | 5.9.0 | Linguagem de programação |
| **RxJS** | 7.8.2 | Programação reativa |
| **Tailwind CSS** | latest | Framework CSS utilitário |
| **SweetAlert2** | 11.26.4 | Modais e notificações |
| **Angular Router** | 21.0.3 | Gerenciamento de rotas |
| **Angular Forms** | 21.0.3 | Formulários reativos |

### Backend

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **NestJS** | 10.3.0 | Framework Node.js |
| **TypeScript** | 5.3.3 | Linguagem de programação |
| **Prisma ORM** | 5.19.1 | ORM para PostgreSQL |
| **PostgreSQL** | - | Banco de dados |
| **Passport JWT** | 10.2.0 | Autenticação JWT |
| **Bcrypt** | 5.1.1 | Hash de senhas |
| **Swagger** | 7.1.1 | Documentação da API |
| **Helmet** | 7.1.0 | Segurança HTTP |
| **Multer** | 1.4.5 | Upload de arquivos |

---

## 🏗️ Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Angular 21)                    │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Diretor   │  │  Gerente   │  │   Login    │            │
│  │  Module    │  │  Module    │  │   Module   │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│         │                │               │                   │
│         └────────────────┴───────────────┘                   │
│                        │                                     │
│               ┌────────┴─────────┐                          │
│               │    Services      │                          │
│               │  (HTTP Clients)  │                          │
│               └────────┬─────────┘                          │
└────────────────────────┼──────────────────────────────────┘
                         │ HTTP/REST
                         │ JWT Auth
┌────────────────────────┼──────────────────────────────────┐
│                        │                                    │
│               ┌────────┴─────────┐                         │
│               │   Controllers    │                         │
│               │  (Routes/Auth)   │                         │
│               └────────┬─────────┘                         │
│                        │                                    │
│               ┌────────┴─────────┐                         │
│               │     Services     │                         │
│               │ (Business Logic) │                         │
│               └────────┬─────────┘                         │
│                        │                                    │
│               ┌────────┴─────────┐                         │
│               │   Prisma ORM     │                         │
│               └────────┬─────────┘                         │
│                     BACKEND (NestJS)                        │
└────────────────────────┼──────────────────────────────────┘
                         │
                         │ SQL
                         ▼
                  ┌──────────────┐
                  │  PostgreSQL  │
                  │   Database   │
                  └──────────────┘
```

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** v22.x ou superior ([Download](https://nodejs.org/))
- **npm** v10.x ou superior (vem com Node.js)
- **PostgreSQL** 14.x ou superior ([Download](https://www.postgresql.org/download/))
- **Git** (opcional, para clonar o repositório)

---

## 🔧 Instalação e Configuração

### 1. Configuração do Backend

#### 1.1. Navegar para a pasta do backend

```bash
cd back-Ggestor
```

#### 1.2. Instalar dependências

```bash
npm install
```

#### 1.3. Instalar Prisma (IMPORTANTE - Versão Específica)

**ATENÇÃO:** O projeto requer especificamente a versão **5.19.1** do Prisma.

**Instalar Prisma CLI (Dependência de Desenvolvimento):**
```bash
npm install prisma@5.19.1 --save-dev
```

**Instalar Prisma Client (Dependência de Produção):**
```bash
npm install @prisma/client@5.19.1
```

#### 1.4. Configurar o banco de dados PostgreSQL

**Criar o banco de dados:**
```sql
CREATE DATABASE "gerenciar-gestor";
```

Ou via terminal:
```bash
psql -U postgres -c "CREATE DATABASE \"gerenciar-gestor\";"
```

#### 1.5. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz da pasta `back-Ggestor` com o seguinte conteúdo:

```env
# Database
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/gerenciar-gestor?schema=public"

# JWT
JWT_SECRET="sua-chave-secreta-jwt-super-segura-aqui-mude-em-producao"
JWT_EXPIRES_IN="24h"

# Server
PORT=3000
```

**⚠️ IMPORTANTE:** Substitua `SUA_SENHA` pela senha do seu PostgreSQL.

#### 1.6. Gerar Prisma Client

```bash
npm run prisma:generate
```

#### 1.7. Executar migrations do banco de dados

```bash
npm run prisma:migrate
```

Se solicitar um nome para a migration, pressione **Enter** para aceitar o padrão ou digite um nome descritivo.

#### 1.8. Executar seed (criar usuário diretor padrão)

```bash
npm run prisma:seed
```

Este comando criará um usuário diretor com as seguintes credenciais:
- **Email:** diretor@admin.com
- **Senha:** 123456

#### 1.9. Iniciar o servidor backend

**Modo desenvolvimento (com hot-reload):**
```bash
npm run start:dev
```

**Modo produção:**
```bash
npm run build
npm run start:prod
```

O backend estará rodando em **http://localhost:3000**

**Documentação Swagger disponível em:** http://localhost:3000/api

---

### 2. Configuração do Frontend

#### 2.1. Abrir um novo terminal e navegar para a pasta do frontend

```bash
cd frontend
```

#### 2.2. Instalar dependências

```bash
npm install
```

#### 2.3. Verificar configuração da API

O arquivo `frontend/src/environments/environment.ts` deve estar configurado assim:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

Se necessário, ajuste a URL da API.

#### 2.4. Iniciar o servidor frontend

```bash
npm run dev
```

Ou usando Angular CLI diretamente:
```bash
ng serve
```

O frontend estará rodando em **http://localhost:4200**

---

## 🔐 Credenciais Padrão

Após executar o seed do banco de dados, use as seguintes credenciais para fazer login:

### Usuário Diretor (Acesso Total)

- **Email:** `diretor@admin.com`
- **Senha:** `123456`

> **Nota:** Você pode criar novos usuários (Diretores, Gerentes e Scrum Masters) através do painel do Diretor.

---

## 📁 Estrutura do Projeto

### Backend (back-Ggestor)

```
back-Ggestor/
├── prisma/
│   ├── migrations/          # Migrations do banco de dados
│   ├── schema.prisma        # Schema do Prisma (modelos)
│   └── seed.ts              # Seed inicial (usuário diretor)
├── src/
│   ├── auth/                # Autenticação (JWT, Guards, Strategies)
│   │   ├── decorators/      # Decorators customizados
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── guards/          # Guards (Auth, Roles)
│   │   └── strategies/      # Passport strategies (JWT)
│   ├── avatars/             # Gestão de avatares
│   │   ├── dto/
│   │   └── interceptors/
│   ├── change-requests/     # Solicitações de troca
│   │   └── dto/
│   ├── prisma/              # Prisma Service
│   ├── projects/            # Gestão de projetos
│   │   └── dto/
│   ├── users/               # Gestão de usuários
│   │   └── dto/
│   ├── utils/               # Utilitários (date.utils.ts)
│   ├── app.module.ts        # Módulo principal
│   └── main.ts              # Bootstrap da aplicação
├── uploads/                 # Avatares uploadados
├── .env                     # Variáveis de ambiente (criar)
├── package.json
└── tsconfig.json
```

### Frontend (frontend)

```
frontend/
├── src/
│   ├── assets/              # Imagens e recursos estáticos
│   ├── components/
│   │   ├── auth/            # Login
│   │   ├── diretor/         # Módulo do Diretor
│   │   │   ├── dashboard/
│   │   │   ├── projetos/
│   │   │   ├── usuarios/
│   │   │   └── request-card/
│   │   ├── gerente/         # Módulo do Gerente
│   │   │   ├── dashboard/
│   │   │   ├── historico/
│   │   │   ├── projeto-card-gerente/
│   │   │   └── solicitar-troca-modal/
│   │   ├── layouts/         # Layouts (Diretor, Gerente)
│   │   └── shared/          # Componentes compartilhados
│   │       ├── avatar-uploader/
│   │       ├── navbar/
│   │       ├── sidebar/
│   │       └── spinner/
│   ├── environments/        # Configurações de ambiente
│   ├── guards/              # Guards de autenticação e roles
│   ├── models/              # Interfaces TypeScript
│   ├── services/            # Services HTTP
│   └── utils/               # Utilitários e validadores
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🌐 Endpoints da API

### Autenticação

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `POST` | `/auth/login` | Login de usuário | Não |

**Body de exemplo:**
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

**Resposta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1...",
  "user": {
    "id": "uuid",
    "nome": "Diretor Admin",
    "email": "diretor@admin.com",
    "cargo": "DIRETOR",
    "avatarUrl": null
  }
}
```

---

### Usuários (Apenas Diretor)

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/users` | Listar todos os usuários | JWT (Diretor) |
| `GET` | `/users/:id` | Buscar usuário por ID | JWT (Diretor) |
| `POST` | `/users` | Criar novo usuário | JWT (Diretor) |
| `PATCH` | `/users/:id` | Atualizar usuário | JWT (Diretor) |
| `DELETE` | `/users/:id` | Remover usuário | JWT (Diretor) |

**Body de exemplo (criar usuário):**
```json
{
  "nome": "João Silva",
  "email": "joao@srempresas.com",
  "senha": "123456",
  "cargo": "GERENTE_DELIVERY"
}
```

**Nota:** Para Scrum Master, email e senha são opcionais.

---

### Projetos

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/projects` | Listar projetos | JWT |
| `GET` | `/projects/:id` | Buscar projeto por ID | JWT |
| `POST` | `/projects` | Criar novo projeto | JWT (Diretor) |
| `PATCH` | `/projects/:id` | Atualizar projeto | JWT (Diretor) |
| `DELETE` | `/projects/:id` | Remover projeto | JWT (Diretor) |

**Body de exemplo (criar projeto):**
```json
{
  "titulo": "Projeto X",
  "detalhes": "Descrição detalhada do projeto",
  "gerenteDeliveryId": "uuid-do-gerente",
  "scrumMasterId": "uuid-do-scrum-master"
}
```

---

### Solicitações de Troca de Scrum Master

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/change/status/:status` | Listar por status (PENDENTE, APROVADO, REPROVADO) | JWT (Diretor) |
| `GET` | `/change/all` | Listar todas as solicitações (logs) | JWT (Diretor) |
| `GET` | `/change/gerente` | Listar solicitações do gerente logado | JWT (Gerente) |
| `POST` | `/change` | Criar solicitação de troca | JWT (Gerente) |
| `PATCH` | `/change/:id/approve` | Aprovar solicitação | JWT (Diretor) |
| `PATCH` | `/change/:id/reject` | Reprovar solicitação | JWT (Diretor) |

**Body de exemplo (criar solicitação):**
```json
{
  "projetoId": "uuid-do-projeto",
  "novoScrumMasterId": "uuid-do-novo-scrum-master",
  "dataSolicitada": "2026-01-20T00:00:00.000Z",
  "motivo": "Mudança de equipe"
}
```

**Body de exemplo (reprovar):**
```json
{
  "motivoReprovacao": "Não atende aos critérios"
}
```

---

### Avatares

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `POST` | `/avatars/upload` | Upload de avatar | JWT |
| `DELETE` | `/avatars/:id` | Remover avatar | JWT |

**Form-data:**
- `file`: arquivo de imagem (jpg, png, gif, webp)

**Ou JSON:**
```json
{
  "avatarBase64": "data:image/png;base64,iVBORw0KGgo...",
  "tipo": "base64"
}
```

---

## 📋 Regras de Negócio

### Usuários

1. **Diretor:**
   - Email e senha são obrigatórios
   - Senha deve ter no mínimo 6 caracteres
   - Possui acesso total ao sistema

2. **Gerente de Delivery:**
   - Email e senha são obrigatórios
   - Senha deve ter no mínimo 6 caracteres
   - Pode gerenciar seus próprios projetos
   - Pode solicitar trocas de Scrum Master

3. **Scrum Master:**
   - Email e senha são opcionais (não faz login)
   - É atribuído a projetos
   - Não possui acesso ao sistema

### Projetos

1. Todo projeto deve ter um Gerente de Delivery
2. Scrum Master é opcional no projeto
3. Apenas o Diretor pode criar, editar ou excluir projetos

### Solicitações de Troca

1. **Regra dos 14 dias:**
   - Só é permitido solicitar uma nova troca após 14 dias da última troca aprovada
   - Validação é feita no backend e frontend

2. **Data da troca:**
   - Deve ser futura (não pode ser no passado)
   - Fuso horário configurado para América/São Paulo

3. **Status:**
   - `PENDENTE`: Aguardando aprovação do Diretor
   - `APROVADO`: Aprovado pelo Diretor, Scrum Master do projeto é atualizado
   - `REPROVADO`: Reprovado pelo Diretor com motivo

4. **Histórico:**
   - Sistema mantém histórico de Scrum Master anterior
   - Campos "SM Atual" e "Novo SM" exibem informações corretas

---

## 📜 Scripts Disponíveis

### Backend

```bash
# Desenvolvimento
npm run start:dev         # Iniciar em modo desenvolvimento (hot-reload)

# Produção
npm run build             # Compilar aplicação
npm run start:prod        # Iniciar em modo produção

# Prisma
npm run prisma:generate   # Gerar Prisma Client
npm run prisma:migrate    # Executar migrations
npm run prisma:seed       # Executar seed (usuário diretor)
npm run prisma:studio     # Abrir Prisma Studio (GUI do banco)

# Testes
npm run test              # Executar testes
npm run test:watch        # Executar testes em modo watch
npm run test:cov          # Executar testes com cobertura
```

### Frontend

```bash
# Desenvolvimento
npm run dev               # Iniciar servidor de desenvolvimento (porta 4200)
ng serve                  # Alternativa usando Angular CLI

# Produção
npm run build             # Compilar para produção
npm run preview           # Preview da build de produção
```

---

## 📚 Documentação Adicional

### Swagger (Documentação da API)

Após iniciar o backend, acesse:

**http://localhost:3000/api**

A documentação Swagger fornece:
- Todos os endpoints disponíveis
- Parâmetros esperados
- Respostas de sucesso e erro
- Possibilidade de testar endpoints diretamente

### Prisma Studio (Gerenciador do Banco de Dados)

Execute o comando:

```bash
cd back-Ggestor
npm run prisma:studio
```

O Prisma Studio será aberto em **http://localhost:5555** e permite:
- Visualizar todas as tabelas
- Editar registros diretamente
- Executar queries
- Gerenciar relações

---

## 🔒 Segurança

### Práticas Implementadas

1. **Autenticação JWT:** Tokens seguros com expiração configurável
2. **Hash de senhas:** Bcrypt com salt de 10 rounds
3. **Guards de rota:** Proteção baseada em roles (Diretor, Gerente)
4. **Helmet:** Headers HTTP de segurança
5. **CORS:** Configurado para aceitar apenas origins permitidos
6. **Validação de dados:** Class-validator em todos os DTOs
7. **Whitelist:** Propriedades não esperadas são rejeitadas

### Recomendações para Produção

- ⚠️ Altere o `JWT_SECRET` para uma chave forte e única
- ⚠️ Use variáveis de ambiente para dados sensíveis
- ⚠️ Configure HTTPS
- ⚠️ Configure CORS para aceitar apenas seu domínio
- ⚠️ Habilite rate limiting
- ⚠️ Configure backups automáticos do banco de dados
- ⚠️ Use senhas fortes para o PostgreSQL

---

## 🐛 Troubleshooting

### Problema: Erro ao conectar com o banco de dados

**Solução:**
1. Verifique se o PostgreSQL está rodando
2. Confirme que o banco `gerenciar-gestor` foi criado
3. Verifique a string de conexão no `.env`
4. Teste a conexão: `psql -U postgres -d gerenciar-gestor`

### Problema: Prisma Client não encontrado

**Solução:**
```bash
cd back-Ggestor
npm run prisma:generate
```

### Problema: Migrations não aplicadas

**Solução:**
```bash
cd back-Ggestor
npm run prisma:migrate
```

### Problema: Frontend não conecta com o backend

**Solução:**
1. Verifique se o backend está rodando em `http://localhost:3000`
2. Confirme a URL da API em `frontend/src/environments/environment.ts`
3. Verifique o console do navegador para erros CORS

### Problema: Erro de versão do Prisma

**Solução:**
```bash
cd back-Ggestor
npm uninstall prisma @prisma/client
npm install prisma@5.19.1 --save-dev
npm install @prisma/client@5.19.1
npm run prisma:generate
```

---

## 📝 Notas Importantes

1. **Versão do Prisma:** Este projeto requer especificamente a versão **5.19.1** do Prisma. Não atualize para versões mais recentes sem testar.

2. **Fuso Horário:** O sistema está configurado para o fuso horário de São Paulo (America/Sao_Paulo, UTC-3).

3. **Upload de Avatares:** Os avatares são salvos na pasta `back-Ggestor/uploads/`. Certifique-se de que esta pasta tenha permissões de escrita.

4. **Portas Padrão:**
   - Backend: 3000
   - Frontend: 4200
   - Prisma Studio: 5555
   - PostgreSQL: 5432

5. **Node.js:** Recomenda-se usar Node.js v22 para compatibilidade total.

---

## 👥 Contribuindo

Este é um projeto privado. Para contribuir:

1. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
2. Faça commit das suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
3. Faça push para a branch (`git push origin feature/MinhaFeature`)
4. Abra um Pull Request

---

## 📄 Licença

Este projeto é privado e confidencial. Todos os direitos reservados.

---

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte a documentação Swagger: http://localhost:3000/api
- Verifique os logs do backend no terminal
- Verifique o console do navegador para erros do frontend

---

**Desenvolvido com ❤️ usando Angular 21 e NestJS**

