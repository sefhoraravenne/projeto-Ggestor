# 🔍 Verificação de Problemas no Login

## Erro: "Credenciais inválidas" (401)

Este erro pode ter várias causas. Siga este guia passo a passo:

## ✅ Checklist de Verificação

### 1. Verificar se o Seed foi Executado

O usuário diretor padrão precisa existir no banco. Verifique:

```bash
# Verificar se o seed foi executado
npm run prisma:seed
```

**Credenciais padrão após o seed:**
- Email: `diretor@admin.com`
- Senha: `123456`

### 2. Verificar se o Usuário Existe no Banco

Use o Prisma Studio para verificar:

```bash
npm run prisma:studio
```

Ou execute uma query SQL:

```sql
SELECT id, nome, email, cargo, senha IS NOT NULL as tem_senha 
FROM users 
WHERE email = 'diretor@admin.com';
```

### 3. Verificar Credenciais no Swagger

No Swagger, use exatamente:
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

**⚠️ ATENÇÃO:**
- Email deve ser exatamente: `diretor@admin.com` (sem espaços)
- Senha deve ser exatamente: `123456` (sem espaços)
- Use aspas duplas no JSON

### 4. Verificar Logs do Servidor

Quando tentar fazer login, verifique os logs no terminal onde o servidor está rodando. Você verá mensagens como:

- `🔐 Tentativa de login: diretor@admin.com`
- `❌ Usuário não encontrado: diretor@admin.com` (se usuário não existe)
- `❌ Usuário sem senha: diretor@admin.com` (se senha não foi criada)
- `❌ Senha inválida para: diretor@admin.com` (se senha está errada)
- `✅ Login bem-sucedido: diretor@admin.com` (se funcionou)

### 5. Verificar Conexão com Banco de Dados

Certifique-se de que:
- PostgreSQL está rodando
- Arquivo `.env` está configurado corretamente
- Banco de dados `gerenciar-gestor` existe

Teste a conexão:
```bash
# No terminal do servidor, você deve ver:
# ✅ Prisma conectado ao banco de dados
```

## 🔧 Soluções

### Solução 1: Recriar o Usuário Diretor

Se o usuário não existe ou está corrompido:

```bash
# 1. Conectar ao banco
psql -U postgres -d gerenciar-gestor

# 2. Deletar usuário existente (se houver)
DELETE FROM users WHERE email = 'diretor@admin.com';

# 3. Executar seed novamente
npm run prisma:seed
```

### Solução 2: Criar Usuário Manualmente

Se o seed não funcionar, crie manualmente:

```bash
# Executar este script Node.js
node -e "
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function criarDiretor() {
  const senhaHash = await bcrypt.hash('123456', 10);
  const diretor = await prisma.user.create({
    data: {
      nome: 'Diretor Admin',
      email: 'diretor@admin.com',
      senha: senhaHash,
      cargo: 'DIRETOR',
    },
  });
  console.log('✅ Usuário criado:', diretor);
  await prisma.\$disconnect();
}

criarDiretor().catch(console.error);
"
```

### Solução 3: Resetar Banco e Recriar Tudo

```bash
# 1. Resetar banco (CUIDADO: apaga todos os dados!)
npx prisma migrate reset

# 2. Executar migrations
npm run prisma:migrate

# 3. Executar seed
npm run prisma:seed
```

### Solução 4: Verificar Hash da Senha

Se o usuário existe mas a senha não funciona, pode ser que o hash esteja incorreto. Recrie a senha:

```bash
# No Prisma Studio ou SQL, atualize a senha:
# Primeiro, gere um novo hash e depois atualize no banco
```

## 📋 Teste Rápido no Swagger

1. Abra: http://localhost:3000/api
2. Vá para `POST /auth/login`
3. Clique em "Try it out"
4. Cole exatamente este JSON:
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```
5. Clique em "Execute"
6. Verifique a resposta

## 🐛 Problemas Comuns

### Problema: "Usuário não encontrado"
**Causa:** Seed não foi executado ou usuário foi deletado
**Solução:** Execute `npm run prisma:seed`

### Problema: "Usuário sem senha"
**Causa:** Usuário foi criado sem senha
**Solução:** Recrie o usuário com o seed

### Problema: "Senha inválida"
**Causa:** Senha digitada está errada ou hash está corrompido
**Solução:** Verifique se está digitando `123456` corretamente

### Problema: "Tentativa de login com cargo sem credenciais"
**Causa:** Tentou fazer login com um usuário SCRUM_MASTER
**Solução:** Use apenas usuários DIRETOR ou GERENTE_DELIVERY

## ✅ Verificação Final

Após seguir os passos, você deve conseguir fazer login e receber:

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "nome": "Diretor Admin",
    "email": "diretor@admin.com",
    "cargo": "DIRETOR",
    "criadoEm": "2024-..."
  }
}
```

## 📞 Se Nada Funcionar

1. Verifique os logs completos do servidor
2. Verifique se o banco de dados está acessível
3. Tente criar um novo usuário via API (se já tiver um token)
4. Verifique se o arquivo `.env` está correto




