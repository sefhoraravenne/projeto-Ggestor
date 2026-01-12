import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
    
    // Configurar timezone do banco de dados para pt-BR (America/Sao_Paulo)
    // Isso garante que todas as datas sejam salvas e lidas no timezone correto
    // O PostgreSQL armazena timestamps with time zone, e converte automaticamente
    // para o timezone da sessão ao salvar e ler
    await this.$executeRaw`SET timezone = 'America/Sao_Paulo'`;
    console.log('✅ Prisma conectado ao banco de dados');
    console.log('✅ Timezone configurado para America/Sao_Paulo (pt-BR)');
    console.log('📅 Todas as datas serão salvas como timestamp with time zone no formato pt-BR');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('✅ Prisma desconectado do banco de dados');
  }
}


