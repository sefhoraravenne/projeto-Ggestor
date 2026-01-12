import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(createProjectDto: CreateProjectDto, userId: string) {
    console.log('📝 Criando projeto');
    console.log('Dados recebidos:', JSON.stringify(createProjectDto, null, 2));
    console.log('Criado por usuário:', userId);

    // Verificar se gerente existe
    const gerente = await this.prisma.user.findUnique({
      where: { id: createProjectDto.gerenteDeliveryId },
    });

    if (!gerente || gerente.cargo !== 'GERENTE_DELIVERY') {
      console.log(`❌ Gerente não encontrado ou inválido: ${createProjectDto.gerenteDeliveryId}`);
      throw new BadRequestException('Gerente de Delivery inválido');
    }

    // Verificar se scrum master existe (se fornecido)
    if (createProjectDto.scrumMasterId) {
      const scrumMaster = await this.prisma.user.findUnique({
        where: { id: createProjectDto.scrumMasterId },
      });

      if (!scrumMaster || scrumMaster.cargo !== 'SCRUM_MASTER') {
        console.log(`❌ Scrum Master não encontrado ou inválido: ${createProjectDto.scrumMasterId}`);
        throw new BadRequestException('Scrum Master inválido');
      }
    }

    const project = await this.prisma.project.create({
      data: {
        titulo: createProjectDto.titulo,
        detalhes: createProjectDto.detalhes,
        gerenteDeliveryId: createProjectDto.gerenteDeliveryId,
        scrumMasterId: createProjectDto.scrumMasterId,
        motivoTroca: createProjectDto.motivoTroca,
      },
      include: {
        gerenteDelivery: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    console.log(`✅ Projeto criado: ${project.id}`);
    return project;
  }

  async findAll(userId?: string, userRole?: string) {
    console.log('📋 Listando projetos');

    let projects;

    // Se for gerente, listar apenas seus projetos
    if (userRole === 'GERENTE_DELIVERY') {
      console.log(`🔍 Buscando projetos para gerente: ${userId}`);
      projects = await this.prisma.project.findMany({
        where: { gerenteDeliveryId: userId },
        include: {
          gerenteDelivery: {
            select: {
              id: true,
              nome: true,
              email: true,
              cargo: true,
            },
          },
          scrumMaster: {
            select: {
              id: true,
              nome: true,
              email: true,
              cargo: true,
            },
          },
        },
        orderBy: { dataCriacao: 'desc' },
      });
      console.log(`✅ Encontrados ${projects.length} projetos para o gerente ${userId}`);
      projects.forEach(p => {
        console.log(`  - Projeto: ${p.titulo}`);
        console.log(`    gerenteDeliveryId (string): ${p.gerenteDeliveryId}`);
        console.log(`    gerenteDelivery (objeto):`, JSON.stringify(p.gerenteDelivery, null, 2));
        console.log(`    Tipo gerenteDeliveryId: ${typeof p.gerenteDeliveryId}`);
      });
    } else {
      // Diretor vê todos
      console.log('📋 Listando todos os projetos (diretor)');
      projects = await this.prisma.project.findMany({
        include: {
          gerenteDelivery: {
            select: {
              id: true,
              nome: true,
              email: true,
              cargo: true,
            },
          },
          scrumMaster: {
            select: {
              id: true,
              nome: true,
              email: true,
              cargo: true,
            },
          },
        },
        orderBy: { dataCriacao: 'desc' },
      });
      console.log(`✅ Encontrados ${projects.length} projetos no total`);
      projects.forEach(p => {
        console.log(`  - Projeto: ${p.titulo}, gerenteDeliveryId: ${p.gerenteDeliveryId}, gerenteDelivery: ${p.gerenteDelivery?.nome}`);
      });
    }

    return projects;
  }

  async findOne(id: string) {
    console.log(`🔍 Buscando projeto: ${id}`);
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        gerenteDelivery: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    if (!project) {
      console.log(`❌ Projeto não encontrado: ${id}`);
      throw new NotFoundException('Projeto não encontrado');
    }

    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto) {
    console.log(`✏️ Atualizando projeto: ${id}`);

    const existingProject = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!existingProject) {
      console.log(`❌ Projeto não encontrado: ${id}`);
      throw new NotFoundException('Projeto não encontrado');
    }

    // Verificar se gerente existe (se fornecido)
    if (updateProjectDto.gerenteDeliveryId) {
      const gerente = await this.prisma.user.findUnique({
        where: { id: updateProjectDto.gerenteDeliveryId },
      });

      if (!gerente || gerente.cargo !== 'GERENTE_DELIVERY') {
        console.log(`❌ Gerente não encontrado ou inválido: ${updateProjectDto.gerenteDeliveryId}`);
        throw new BadRequestException('Gerente de Delivery inválido');
      }
    }

    // Verificar se scrum master existe (se fornecido)
    if (updateProjectDto.scrumMasterId) {
      const scrumMaster = await this.prisma.user.findUnique({
        where: { id: updateProjectDto.scrumMasterId },
      });

      if (!scrumMaster || scrumMaster.cargo !== 'SCRUM_MASTER') {
        console.log(`❌ Scrum Master não encontrado ou inválido: ${updateProjectDto.scrumMasterId}`);
        throw new BadRequestException('Scrum Master inválido');
      }
    }

    const project = await this.prisma.project.update({
      where: { id },
      data: {
        titulo: updateProjectDto.titulo,
        detalhes: updateProjectDto.detalhes,
        gerenteDeliveryId: updateProjectDto.gerenteDeliveryId,
        scrumMasterId: updateProjectDto.scrumMasterId,
        motivoTroca: updateProjectDto.motivoTroca,
      },
      include: {
        gerenteDelivery: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    console.log(`✅ Projeto atualizado: ${project.id}`);
    return project;
  }

  async remove(id: string) {
    console.log(`🗑️ Removendo projeto: ${id}`);

    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      console.log(`❌ Projeto não encontrado: ${id}`);
      throw new NotFoundException('Projeto não encontrado');
    }

    await this.prisma.project.delete({
      where: { id },
    });

    console.log(`✅ Projeto removido: ${id}`);
    return { message: 'Projeto removido com sucesso' };
  }
}

