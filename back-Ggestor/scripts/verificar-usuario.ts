import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function verificarUsuario() {
  console.log('🔍 Verificando usuário diretor...\n');

  const email = 'diretor@admin.com';
  const senha = '123456';

  try {
    // Buscar usuário
    const user = await prisma.user.findUnique({
      where: { email },
      include: { avatar: true },
    });

    if (!user) {
      console.log('❌ Usuário não encontrado!');
      console.log('💡 Execute: npm run prisma:seed\n');
      return;
    }

    console.log('✅ Usuário encontrado:');
    console.log(`   ID: ${user.id}`);
    console.log(`   Nome: ${user.nome}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Cargo: ${user.cargo}`);
    console.log(`   Tem senha: ${user.senha ? 'Sim' : 'Não'}`);

    if (!user.senha) {
      console.log('\n❌ Usuário não tem senha!');
      console.log('💡 Recrie o usuário com: npm run prisma:seed\n');
      return;
    }

    // Testar senha
    console.log('\n🔐 Testando senha...');
    const senhaValida = await bcrypt.compare(senha, user.senha);

    if (senhaValida) {
      console.log('✅ Senha está correta!');
      console.log('\n📋 Credenciais para login:');
      console.log(`   Email: ${email}`);
      console.log(`   Senha: ${senha}\n`);
    } else {
      console.log('❌ Senha está incorreta ou hash está corrompido!');
      console.log('💡 Recrie o usuário com: npm run prisma:seed\n');
    }

    // Verificar cargo
    if (user.cargo !== 'DIRETOR' && user.cargo !== 'GERENTE_DELIVERY') {
      console.log(`⚠️  Cargo: ${user.cargo} - Este cargo não pode fazer login!`);
    } else {
      console.log('✅ Cargo permite login!');
    }
  } catch (error) {
    console.error('❌ Erro ao verificar usuário:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verificarUsuario();




