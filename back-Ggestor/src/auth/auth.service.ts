import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, senha } = loginDto;

    console.log(`🔐 Tentativa de login: ${email}`);

    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        avatar: true,
      },
    });

    if (!user) {
      console.log(`❌ Usuário não encontrado: ${email}`);
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Verificar se o usuário tem senha (apenas diretor e gerente têm)
    if (!user.senha) {
      console.log(`❌ Usuário sem senha: ${email}`);
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Verificar se é diretor ou gerente
    if (user.cargo !== 'DIRETOR' && user.cargo !== 'GERENTE_DELIVERY') {
      console.log(`❌ Tentativa de login com cargo sem credenciais: ${user.cargo}`);
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Comparar senha
    const isPasswordValid = await bcrypt.compare(senha, user.senha);

    if (!isPasswordValid) {
      console.log(`❌ Senha inválida para: ${email}`);
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Gerar token JWT
    const payload = { sub: user.id, email: user.email, cargo: user.cargo };
    const token = this.jwtService.sign(payload);

    console.log(`✅ Login bem-sucedido: ${email}`);

    // Retornar usuário sem senha
    const { senha: _, ...userWithoutPassword } = user;

    return {
      access_token: token,
      user: userWithoutPassword,
    };
  }
}

