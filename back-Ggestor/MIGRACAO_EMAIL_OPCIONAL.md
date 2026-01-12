# Migração: Tornar email opcional

Para aplicar a mudança no schema do Prisma que torna o campo `email` opcional (para permitir SCRUM_MASTER sem email), execute:

```bash
cd back-Ggestor
npx prisma migrate dev --name make_email_optional
```

Ou se estiver usando npm scripts:

```bash
cd back-Ggestor
npm run prisma:migrate -- --name make_email_optional
```

**IMPORTANTE:** Após executar a migração, reinicie o servidor backend.




