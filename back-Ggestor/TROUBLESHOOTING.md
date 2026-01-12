# 🐛 Troubleshooting - Resolução de Problemas

## Erro ao Executar Seed

### Problema: "run prisma:seed" não funciona

**Solução:** Use o comando completo com `npm`:
```bash
npm run prisma:seed
```

**NÃO use:**
- ❌ `run prisma:seed`
- ❌ `prisma:seed`
- ❌ `npm prisma:seed`

### Problema: "O sistema não pode encontrar o arquivo especificado"

**Possíveis causas e soluções:**

#### 1. Verificar se está na pasta correta
```bash
cd back-Ggestor
pwd  # No Linux/Mac
cd   # No Windows PowerShell
```

#### 2. Verificar se as dependências estão instaladas
```bash
npm install
```

#### 3. Verificar se o Prisma Client foi gerado
```bash
npm run prisma:generate
```

#### 4. Verificar se o ts-node está instalado
```bash
npm list ts-node
```

Se não estiver instalado:
```bash
npm install --save-dev ts-node
```

#### 5. Tentar executar diretamente com node
```bash
npx ts-node prisma/seed.ts
```

#### 6. Verificar se o arquivo .env existe e está configurado
Certifique-se de que o arquivo `.env` existe na raiz de `back-Ggestor` com:
```env
DATABASE_URL="postgresql://postgres:1104@localhost:5432/gerenciar-gestor?schema=public"
JWT_SECRET="sua-chave-secreta-jwt-super-segura-aqui-mude-em-producao"
JWT_EXPIRES_IN="24h"
PORT=3000
```

#### 7. Verificar se o banco de dados existe e está acessível
```bash
# Testar conexão com psql
psql -U postgres -d gerenciar-gestor
```

Se não conseguir conectar, verifique:
- PostgreSQL está rodando?
- Credenciais no `.env` estão corretas?
- Banco de dados `gerenciar-gestor` foi criado?

### Problema: "Cannot find module '@prisma/client'"

**Solução:**
```bash
npm run prisma:generate
npm install
```

### Problema: "Table does not exist"

**Solução:**
```bash
npm run prisma:migrate
```

### Problema: Erro de sintaxe TypeScript no seed

**Solução:** Verificar se o `tsconfig.json` está configurado corretamente. Se necessário, execute:
```bash
npx ts-node --transpile-only prisma/seed.ts
```

## Comandos Alternativos

Se `npm run prisma:seed` não funcionar, tente:

### Opção 1: Usar npx diretamente
```bash
npx ts-node prisma/seed.ts
```

### Opção 2: Compilar e executar
```bash
# Compilar TypeScript
npx tsc prisma/seed.ts --outDir dist --module commonjs --esModuleInterop

# Executar JavaScript compilado
node dist/prisma/seed.js
```

### Opção 3: Usar Prisma db seed (se configurado)
```bash
npx prisma db seed
```

## Verificação de Ambiente

Execute estes comandos para verificar seu ambiente:

```bash
# Verificar Node.js
node --version  # Deve ser v22 ou superior

# Verificar npm
npm --version

# Verificar se está na pasta correta
ls prisma/seed.ts  # Linux/Mac
dir prisma\seed.ts  # Windows

# Verificar dependências
npm list @prisma/client
npm list ts-node

# Verificar Prisma
npx prisma --version
```

## Resetar Tudo e Começar do Zero

Se nada funcionar, tente resetar:

```bash
# 1. Limpar node_modules
rm -rf node_modules  # Linux/Mac
rmdir /s node_modules  # Windows

# 2. Limpar package-lock.json
rm package-lock.json  # Linux/Mac
del package-lock.json  # Windows

# 3. Reinstalar dependências
npm install

# 4. Gerar Prisma Client
npm run prisma:generate

# 5. Executar migrations
npm run prisma:migrate

# 6. Executar seed
npm run prisma:seed
```

## Logs e Debug

Para ver mais detalhes do erro:

```bash
# Com verbose
npm run prisma:seed --verbose

# Ou com node diretamente
NODE_ENV=development npx ts-node prisma/seed.ts
```

## Suporte Adicional

Se o problema persistir:
1. Verifique os logs completos do erro
2. Confirme que está usando Node.js v22 ou superior
3. Verifique se todas as dependências estão instaladas
4. Tente executar em um terminal novo/limpo




