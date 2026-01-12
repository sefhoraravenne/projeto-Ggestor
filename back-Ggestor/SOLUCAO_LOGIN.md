# 🔐 Solução Rápida: Erro de Login

## ⚡ Solução Rápida (3 passos)

### 1. Verificar se o usuário existe
```bash
npm run verificar:usuario
```

Este comando vai mostrar:
- ✅ Se o usuário existe
- ✅ Se a senha está correta
- ✅ Se o cargo permite login

### 2. Se o usuário não existir, criar:
```bash
npm run prisma:seed
```

### 3. Testar login no Swagger

**URL:** http://localhost:3000/api

**Endpoint:** `POST /auth/login`

**Body (JSON):**
```json
{
  "email": "diretor@admin.com",
  "senha": "123456"
}
```

## 📋 Credenciais Padrão

Após executar o seed:
- **Email:** `diretor@admin.com`
- **Senha:** `123456`

## ⚠️ Problemas Comuns

### Erro: "Credenciais inválidas"

**Possíveis causas:**

1. **Usuário não existe**
   - Solução: `npm run prisma:seed`

2. **Senha errada**
   - Verifique: está digitando `123456` (sem espaços)
   - No Swagger, use aspas duplas: `"senha": "123456"`

3. **Usuário sem senha**
   - Solução: Recrie o usuário com `npm run prisma:seed`

4. **Cargo incorreto**
   - Apenas `DIRETOR` e `GERENTE_DELIVERY` podem fazer login
   - Solução: Verifique o cargo do usuário no banco

## 🔍 Verificação Detalhada

Execute este comando para ver detalhes:
```bash
npm run verificar:usuario
```

## 🚀 Se Ainda Não Funcionar

1. Verifique os logs do servidor (terminal onde `npm run start:dev` está rodando)
2. Verifique se o banco de dados está conectado
3. Verifique o arquivo `.env` está correto
4. Veja o guia completo: `VERIFICAR_LOGIN.md`




