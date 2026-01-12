# ⚡ Instruções Rápidas - Criar Usuário Diretor

## 🎯 Problema Atual

Você não tem usuários no banco de dados, por isso o login não funciona.

## ✅ Solução Rápida (Escolha uma opção)

### Opção 1: Usar o arquivo .bat (Mais Fácil no Windows)

1. Vá até a pasta `back-Ggestor`
2. Clique duas vezes no arquivo: **`executar-seed.bat`**
3. Aguarde a execução
4. Pronto! O usuário será criado

### Opção 2: Usar CMD (Prompt de Comando)

1. Abra o **Prompt de Comando** (não PowerShell)
2. Execute:
```cmd
cd C:\Projetos\BackFront\projeto-Ggestor\back-Ggestor
npm run prisma:seed
```

### Opção 3: Corrigir PowerShell e usar npm

1. Abra PowerShell como **Administrador**
2. Execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
3. Depois execute:
```powershell
cd C:\Projetos\BackFront\projeto-Ggestor\back-Ggestor
npm run prisma:seed
```

### Opção 4: Usar npx diretamente

No PowerShell ou CMD:

```cmd
cd C:\Projetos\BackFront\projeto-Ggestor\back-Ggestor
npx ts-node prisma/seed.ts
```

## ✅ Verificar se Funcionou

Após executar, você deve ver:

```
🌱 Iniciando seed...
✅ Usuário diretor criado: diretor@admin.com
✅ Seed concluído!
```

## 🔐 Testar Login

1. Abra: http://localhost:3000/api
2. Vá em `POST /auth/login`
3. Use:
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

## 🎯 Recomendação

**Use a Opção 1** (arquivo .bat) - é a mais simples no Windows!




