# ✅ Comandos Corretos - Guia Rápido

## ⚠️ IMPORTANTE: Sempre use `npm run` antes do nome do script!

## Comandos Corretos

### ✅ CORRETO
```bash
npm run prisma:seed
```

### ❌ INCORRETO
```bash
run prisma:seed          # ❌ Falta "npm"
prisma:seed              # ❌ Falta "npm run"
npm prisma:seed          # ❌ Falta "run"
```

## Sequência Completa de Comandos

Execute na ordem abaixo, **sempre dentro da pasta `back-Ggestor`**:

```bash
# 1. Navegar para a pasta (se ainda não estiver)
cd back-Ggestor

# 2. Instalar dependências
npm install

# 3. Gerar Prisma Client
npm run prisma:generate

# 4. Executar migrations
npm run prisma:migrate

# 5. Executar seed
npm run prisma:seed

# 6. Iniciar servidor
npm run start:dev
```

## Verificação Rápida

Antes de executar o seed, verifique:

```bash
# Verificar se está na pasta correta
pwd  # Linux/Mac - deve mostrar caminho com "back-Ggestor"
cd   # Windows PowerShell - deve mostrar caminho com "back-Ggestor"

# Verificar se o arquivo seed existe
ls prisma/seed.ts    # Linux/Mac
dir prisma\seed.ts  # Windows

# Verificar se node_modules existe
ls node_modules     # Linux/Mac
dir node_modules    # Windows
```

## Se o Comando Ainda Não Funcionar

Tente estas alternativas:

### Opção 1: Usar npx diretamente
```bash
npx ts-node prisma/seed.ts
```

### Opção 2: Verificar se ts-node está instalado
```bash
npm list ts-node
```

Se não estiver:
```bash
npm install --save-dev ts-node
```

### Opção 3: Reinstalar tudo
```bash
# Limpar e reinstalar
rm -rf node_modules package-lock.json  # Linux/Mac
rmdir /s node_modules & del package-lock.json  # Windows

npm install
npm run prisma:generate
npm run prisma:seed
```

## Erro Específico: "O sistema não pode encontrar o arquivo especificado"

Este erro geralmente significa:

1. **Você não está na pasta correta**
   - Solução: `cd back-Ggestor`

2. **Dependências não instaladas**
   - Solução: `npm install`

3. **Prisma Client não gerado**
   - Solução: `npm run prisma:generate`

4. **Arquivo .env não existe ou está incorreto**
   - Solução: Criar arquivo `.env` na raiz de `back-Ggestor`

## Dica Final

Sempre execute os comandos no **PowerShell** ou **Terminal** (não no CMD antigo do Windows), e certifique-se de estar na pasta `back-Ggestor`.

Para verificar:
```powershell
Get-Location  # PowerShell
# Deve mostrar: C:\Projetos\BackFront\projeto-Ggestor\back-Ggestor
```




