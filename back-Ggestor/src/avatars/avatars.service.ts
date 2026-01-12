import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAvatarDto } from './dto/create-avatar.dto';
import { UpdateAvatarDto } from './dto/update-avatar.dto';

@Injectable()
export class AvatarsService {
  constructor(private prisma: PrismaService) {}

  async create(createAvatarDto: CreateAvatarDto) {
    console.log('📝 Criando avatar');

    // Se for URL relativa (começa com /uploads), converter para URL completa
    let url = createAvatarDto.url;
    if (url.startsWith('/uploads/')) {
      url = `http://localhost:3000${url}`;
    }

    const avatar = await this.prisma.avatar.create({
      data: {
        url,
        tipo: createAvatarDto.tipo || 'file',
      },
    });

    console.log(`✅ Avatar criado: ${avatar.id}`);
    return avatar;
  }

  async findAll() {
    console.log('📋 Listando todos os avatares');
    return this.prisma.avatar.findMany({
      orderBy: { criadoEm: 'desc' },
    });
  }

  async findOne(id: string) {
    console.log(`🔍 Buscando avatar: ${id}`);
    const avatar = await this.prisma.avatar.findUnique({
      where: { id },
    });

    if (!avatar) {
      console.log(`❌ Avatar não encontrado: ${id}`);
      throw new NotFoundException('Avatar não encontrado');
    }

    return avatar;
  }

  async update(id: string, updateAvatarDto: UpdateAvatarDto) {
    console.log(`✏️ Atualizando avatar: ${id}`);

    const existingAvatar = await this.prisma.avatar.findUnique({
      where: { id },
    });

    if (!existingAvatar) {
      console.log(`❌ Avatar não encontrado: ${id}`);
      throw new NotFoundException('Avatar não encontrado');
    }

    const avatar = await this.prisma.avatar.update({
      where: { id },
      data: {
        url: updateAvatarDto.url,
        tipo: updateAvatarDto.tipo,
      },
    });

    console.log(`✅ Avatar atualizado: ${avatar.id}`);
    return avatar;
  }

  async remove(id: string) {
    console.log(`🗑️ Removendo avatar: ${id}`);

    const avatar = await this.prisma.avatar.findUnique({
      where: { id },
      include: {
        usuarios: true,
      },
    });

    if (!avatar) {
      console.log(`❌ Avatar não encontrado: ${id}`);
      throw new NotFoundException('Avatar não encontrado');
    }

    // Verificar se há usuários usando este avatar
    if (avatar.usuarios.length > 0) {
      console.log(`❌ Avatar está em uso por ${avatar.usuarios.length} usuário(s)`);
      throw new BadRequestException('Não é possível remover avatar que está em uso');
    }

    await this.prisma.avatar.delete({
      where: { id },
    });

    console.log(`✅ Avatar removido: ${id}`);
    return { message: 'Avatar removido com sucesso' };
  }
}

