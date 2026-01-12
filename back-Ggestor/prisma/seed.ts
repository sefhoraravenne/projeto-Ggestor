import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('🌱 Iniciando seed...');

  // Criar usuário diretor padrão
  const diretorEmail = 'diretor@admin.com';
  const diretorSenha = '123456';
  
  const diretorExistente = await prisma.user.findUnique({
    where: { email: diretorEmail },
  });

  if (diretorExistente) {
    console.log('✅ Usuário diretor já existe, pulando criação...');
  } else {
    const hashedPassword = await bcrypt.hash(diretorSenha, 10);
    
    const diretor = await prisma.user.create({
      data: {
        nome: 'Diretor Admin',
        email: diretorEmail,
        senha: hashedPassword,
        cargo: 'DIRETOR',
      },
    });

    console.log('✅ Usuário diretor criado:', diretor.email);
  }

  console.log('✅ Seed concluído!');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

