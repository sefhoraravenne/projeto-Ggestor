# 🚀 Comandos para Implementação do Backend

## Sequência Completa de Comandos

Execute os comandos na ordem abaixo:

### 1. Navegar para a pasta do backend
```bash
cd back-Ggestor
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Criar arquivo .env
Crie manualmente o arquivo `.env` na raiz de `back-Ggestor` com:
```env
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-gestor?schema=public"
JWT_SECRET="sua-chave-secreta-jwt-super-segura-aqui-mude-em-producao"
JWT_EXPIRES_IN="24h"
PORT=3000
```

**⚠️ IMPORTANTE:** Ajuste `postgres:1104` para suas credenciais do PostgreSQL.

### 4. Gerar Prisma Client
```bash
npm run prisma:generate
```

### 5. Executar migrations (cria tabelas no banco)
```bash
npm run prisma:migrate
```

Quando solicitado, dê um nome à migration (ex: `init`)

### 6. Executar seed (cria usuário diretor padrão)
```bash
npm run prisma:seed
```

**⚠️ IMPORTANTE:** 
- Use `npm run prisma:seed` (não apenas `run prisma:seed`)
- Certifique-se de estar na pasta `back-Ggestor`
- Se der erro, veja `TROUBLESHOOTING.md` ou `COMANDOS_CORRETOS.md`

### 7. Iniciar servidor em modo desenvolvimento
```bash
npm run start:dev
```

## ✅ Verificação

Após executar todos os comandos:

1. **Servidor rodando:** http://localhost:3000
2. **Swagger:** http://localhost:3000/api
3. **Credenciais padrão:**
   - Email: `diretor@admin.com`
   - Senha: `123456`

## 🔧 Comandos Úteis

### Ver dados no banco (Prisma Studio)
```bash
npm run prisma:studio
```

### Resetar banco de dados
```bash
npx prisma migrate reset
npm run prisma:seed
```

### Compilar para produção
```bash
npm run build
npm run start:prod
```

## 📝 Checklist

- [ ] Node.js v22 instalado
- [ ] PostgreSQL instalado e rodando
- [ ] Banco de dados `gerenciar-gestor` criado
- [ ] Arquivo `.env` criado com credenciais corretas
- [ ] Dependências instaladas (`npm install`)
- [ ] Prisma Client gerado
- [ ] Migrations executadas
- [ ] Seed executado
- [ ] Servidor rodando sem erros
- [ ] Swagger acessível

## 🐛 Troubleshooting

### Erro: "Cannot find module '@prisma/client'"
```bash
npm run prisma:generate
```

### Erro: "Table does not exist"
```bash
npm run prisma:migrate
```

### Erro: "Connection refused"
- Verifique se PostgreSQL está rodando
- Confirme credenciais no `.env`
- Teste conexão: `psql -U postgres -d gerenciar-gestor`

### Erro: "Port 3000 already in use"
- Altere `PORT=3001` no `.env`
- Ou pare o processo usando a porta 3000

