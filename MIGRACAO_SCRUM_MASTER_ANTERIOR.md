# Migração - Campo scrumMasterAnteriorId

## Alterações no Schema

Foi adicionado o campo `scrumMasterAnteriorId` na tabela `ChangeRequest` para salvar o Scrum Master que estava no projeto quando a solicitação foi criada.

## Passos para Aplicar a Migração

1. **Gerar a migração do Prisma**:
   ```bash
   cd back-Ggestor
   npx prisma migrate dev --name add_scrum_master_anterior
   ```

2. **Aplicar a migração no banco de dados**:
   A migração será aplicada automaticamente quando você executar o comando acima.

## Arquivos Modificados

### Backend:
- `back-Ggestor/prisma/schema.prisma` - Adicionado campo `scrumMasterAnteriorId` e relação
- `back-Ggestor/src/change-requests/change-requests.service.ts`:
  - Salva `scrumMasterAnteriorId` ao criar solicitação
  - Inclui `scrumMasterAnterior` em todos os includes

### Frontend:
- `frontend/src/models/change-request.model.ts` - Adicionado campo `scrumMasterAnteriorId` e interface `User`
- `frontend/src/components/diretor/dashboard/diretor-dashboard.component.ts` - Usa `scrumMasterAnterior` para exibir o SM atual correto

## Como Funciona

1. Quando uma solicitação é criada, o backend salva o `scrumMasterId` atual do projeto em `scrumMasterAnteriorId`
2. Quando a solicitação é aprovada, o projeto é atualizado com o novo Scrum Master
3. No frontend, ao exibir solicitações aprovadas, o "SM Atual" usa o `scrumMasterAnterior` salvo na solicitação

## Importante

⚠️ **Você precisa executar a migração do Prisma antes de testar!**

Execute o comando:
```bash
cd back-Ggestor
npx prisma migrate dev --name add_scrum_master_anterior
```



