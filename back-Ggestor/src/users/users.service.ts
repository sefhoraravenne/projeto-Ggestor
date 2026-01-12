import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    console.log('📝 Criando usuário');
    console.log('Dados recebidos:', JSON.stringify(createUserDto, null, 2));

    // Se cargo é SCRUM_MASTER, não precisa de email/senha
    if (createUserDto.cargo === 'SCRUM_MASTER') {
      console.log('✅ Criando usuário SCRUM_MASTER (sem email/senha)');
      // Remover email e senha se for Scrum Master
      createUserDto.email = undefined;
      createUserDto.senha = undefined;
    } else {
      // Para outros cargos, email é obrigatório
      if (!createUserDto.email) {
        console.log('❌ Email é obrigatório para cargo:', createUserDto.cargo);
        throw new BadRequestException('Email é obrigatório');
      }

      // Verificar se email já existe (apenas se email foi fornecido)
      if (createUserDto.email) {
        const existingUser = await this.prisma.user.findUnique({
          where: { email: createUserDto.email },
        });

        if (existingUser) {
          console.log(`❌ Email já existe: ${createUserDto.email}`);
          throw new BadRequestException('Email já cadastrado');
        }
      }

      // Se cargo é GERENTE_DELIVERY ou DIRETOR, senha é obrigatória
      if ((createUserDto.cargo === 'GERENTE_DELIVERY' || createUserDto.cargo === 'DIRETOR') && !createUserDto.senha) {
        console.log('❌ Senha obrigatória para cargo:', createUserDto.cargo);
        throw new BadRequestException('Senha é obrigatória');
      }
    }

    // Hash da senha se fornecida
    let hashedPassword: string | undefined;
    if (createUserDto.senha) {
      hashedPassword = await bcrypt.hash(createUserDto.senha, 10);
    }

    // Verificar se avatarId existe (se fornecido)
    if (createUserDto.avatarId) {
      const avatar = await this.prisma.avatar.findUnique({
        where: { id: createUserDto.avatarId },
      });

      if (!avatar) {
        console.log(`❌ Avatar não encontrado: ${createUserDto.avatarId}`);
        throw new BadRequestException('Avatar não encontrado');
      }
    }

    // Preparar dados para criação, removendo campos undefined
    const userData: any = {
      nome: createUserDto.nome,
      cargo: createUserDto.cargo,
    };

    if (createUserDto.email) {
      userData.email = createUserDto.email;
    }

    if (hashedPassword) {
      userData.senha = hashedPassword;
    }

    if (createUserDto.avatarId) {
      userData.avatarId = createUserDto.avatarId;
    }

    console.log('📤 Dados finais para criação:', JSON.stringify(userData, null, 2));

    const user = await this.prisma.user.create({
      data: userData,
      include: {
        avatar: true,
      },
    });

    console.log(`✅ Usuário criado: ${user.email}`);
    const { senha, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async findAll() {
    console.log('📋 Listando todos os usuários');
    const users = await this.prisma.user.findMany({
      include: {
        avatar: true,
      },
      orderBy: { criadoEm: 'desc' },
    });

    return users.map(({ senha, ...user }) => user);
  }

  async findScrumMasters() {
    console.log('📋 Listando Scrum Masters');
    const users = await this.prisma.user.findMany({
      where: {
        cargo: 'SCRUM_MASTER',
      },
      include: {
        avatar: true,
      },
      orderBy: { nome: 'asc' },
    });

    return users.map(({ senha, ...user }) => user);
  }

  async findOne(id: string) {
    console.log(`🔍 Buscando usuário: ${id}`);
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        avatar: true,
      },
    });

    if (!user) {
      console.log(`❌ Usuário não encontrado: ${id}`);
      throw new NotFoundException('Usuário não encontrado');
    }

    const { senha, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    console.log(`✏️ Atualizando usuário: ${id}`);

    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      console.log(`❌ Usuário não encontrado: ${id}`);
      throw new NotFoundException('Usuário não encontrado');
    }

    // Se email está sendo alterado, verificar se já existe
    if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
      const emailExists = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (emailExists) {
        console.log(`❌ Email já existe: ${updateUserDto.email}`);
        throw new BadRequestException('Email já cadastrado');
      }
    }

    // Hash da senha se fornecida
    let hashedPassword: string | undefined;
    if (updateUserDto.senha) {
      hashedPassword = await bcrypt.hash(updateUserDto.senha, 10);
    }

    // Se cargo é GERENTE_DELIVERY e não tem senha, manter a senha existente ou exigir nova
    if (updateUserDto.cargo === 'GERENTE_DELIVERY' && !hashedPassword && !existingUser.senha) {
      console.log('❌ Senha obrigatória para Gerente de Delivery');
      throw new BadRequestException('Senha é obrigatória para Gerente de Delivery');
    }

    // Verificar se avatarId existe (se fornecido)
    if (updateUserDto.avatarId) {
      const avatar = await this.prisma.avatar.findUnique({
        where: { id: updateUserDto.avatarId },
      });

      if (!avatar) {
        console.log(`❌ Avatar não encontrado: ${updateUserDto.avatarId}`);
        throw new BadRequestException('Avatar não encontrado');
      }
    }

    const updateData: any = {};
    
    if (updateUserDto.nome !== undefined) updateData.nome = updateUserDto.nome;
    if (updateUserDto.email !== undefined) updateData.email = updateUserDto.email;
    if (updateUserDto.cargo !== undefined) updateData.cargo = updateUserDto.cargo;
    if (hashedPassword !== undefined) updateData.senha = hashedPassword;
    if (updateUserDto.avatarId !== undefined) {
      updateData.avatarId = updateUserDto.avatarId;
      console.log(`🖼️ Atualizando avatarId para: ${updateUserDto.avatarId}`);
    }

    console.log('📤 Dados de atualização:', JSON.stringify(updateData, null, 2));

    const user = await this.prisma.user.update({
      where: { id },
      data: updateData,
      include: {
        avatar: true,
      },
    });

    console.log(`✅ Usuário atualizado: ${user.email || user.nome}`);
    console.log(`🖼️ Avatar do usuário:`, user.avatar ? `ID: ${user.avatar.id}, URL: ${user.avatar.url}` : 'Nenhum');
    const { senha, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async remove(id: string) {
    console.log(`🗑️ Removendo usuário: ${id}`);

    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      console.log(`❌ Usuário não encontrado: ${id}`);
      throw new NotFoundException('Usuário não encontrado');
    }

    await this.prisma.user.delete({
      where: { id },
    });

    console.log(`✅ Usuário removido: ${id}`);
    return { message: 'Usuário removido com sucesso' };
  }
}

