# 🚀 Criar Usuário Diretor - Solução Rápida

## ⚠️ Problema: Não há usuários no banco de dados

Você precisa executar o seed para criar o usuário diretor padrão.

## ✅ Solução: Executar o Seed

### Opção 1: Via npm (Recomendado)

No terminal PowerShell, execute:

```powershell
cd back-Ggestor
npm run prisma:seed
```

### Opção 2: Se der erro de política do PowerShell

Execute este comando primeiro para permitir scripts:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Depois execute:

```powershell
npm run prisma:seed
```

### Opção 3: Usar npx diretamente

```powershell
npx ts-node prisma/seed.ts
```

### Opção 4: Usar CMD ao invés de PowerShell

Abra o **Prompt de Comando** (CMD) e execute:

```cmd
cd C:\Projetos\BackFront\projeto-Ggestor\back-Ggestor
npm run prisma:seed
```

## ✅ Verificar se Funcionou

Após executar o seed, você deve ver:

```
🌱 Iniciando seed...
✅ Usuário diretor criado: diretor@admin.com
✅ Seed concluído!
```

## 🔐 Credenciais Criadas

Após o seed, você pode fazer login com:

- **Email:** `diretor@admin.com`
- **Senha:** `123456`

## 🧪 Testar Login

1. Abra o Swagger: http://localhost:3000/api
2. Vá para `POST /auth/login`
3. Clique em "Try it out"
4. Cole este JSON:

```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

5. Clique em "Execute"
6. Você deve receber um `access_token` e os dados do usuário

## 🔍 Verificar Usuário no Banco

Para verificar se o usuário foi criado:

```powershell
npm run verificar:usuario
```

Ou use o Prisma Studio:

```powershell
npm run prisma:studio
```

## ❌ Se Ainda Não Funcionar

Se nenhuma das opções acima funcionar, crie o usuário manualmente via SQL:

1. Conecte ao banco:
```sql
psql -U postgres -d gerenciar-gestor
```

2. Execute (substitua o hash pela senha hasheada):
```sql
-- Primeiro, gere o hash da senha "123456" usando Node.js
-- Depois insira no banco
INSERT INTO users (id, nome, email, senha, cargo, "criadoEm")
VALUES (
  gen_random_uuid(),
  'Diretor Admin',
  'diretor@admin.com',
  '$2b$10$...', -- Hash da senha 123456
  'DIRETOR',
  NOW()
);
```

Mas é mais fácil usar o seed! Tente a Opção 4 (CMD) se PowerShell não funcionar.




