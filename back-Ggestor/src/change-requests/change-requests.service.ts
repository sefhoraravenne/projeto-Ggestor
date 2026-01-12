import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChangeRequestDto } from './dto/create-change-request.dto';
import { RejectChangeRequestDto } from './dto/reject-change-request.dto';
import { Status } from '@prisma/client';
import { parseDateToBrazilianTimezone, getCurrentBrazilianDate } from '../utils/date.utils';

@Injectable()
export class ChangeRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateChangeRequestDto, gerenteId: string) {
    console.log('📝 Criando solicitação de troca:', createDto.projetoId);

    // Verificar se projeto existe
    const projeto = await this.prisma.project.findUnique({
      where: { id: createDto.projetoId },
      include: { gerenteDelivery: true },
    });

    if (!projeto) {
      console.log(`❌ Projeto não encontrado: ${createDto.projetoId}`);
      throw new NotFoundException('Projeto não encontrado');
    }

    // Verificar se o gerente é o dono do projeto
    if (projeto.gerenteDeliveryId !== gerenteId) {
      console.log(`❌ Gerente não é dono do projeto`);
      throw new BadRequestException('Você não é o gerente deste projeto');
    }

    // Verificar se novo Scrum Master existe e é SCRUM_MASTER
    const novoScrumMaster = await this.prisma.user.findUnique({
      where: { id: createDto.novoScrumMasterId },
    });

    if (!novoScrumMaster || novoScrumMaster.cargo !== 'SCRUM_MASTER') {
      console.log(`❌ Scrum Master inválido: ${createDto.novoScrumMasterId}`);
      throw new BadRequestException('Scrum Master inválido');
    }

    // Verificar se data solicitada não é anterior ao dia atual
    // Converter data para timezone pt-BR
    const dataSolicitada = parseDateToBrazilianTimezone(createDto.dataSolicitada);
    const hoje = getCurrentBrazilianDate();
    hoje.setHours(0, 0, 0, 0);
    dataSolicitada.setHours(0, 0, 0, 0);

    if (dataSolicitada < hoje) {
      console.log(`❌ Data solicitada é anterior ao dia atual`);
      throw new BadRequestException('Data solicitada não pode ser anterior ao dia atual');
    }

    // Verificar se já existem solicitações aprovadas para este projeto
    const solicitacoesAprovadas = await this.prisma.changeRequest.findMany({
      where: {
        projetoId: createDto.projetoId,
        status: Status.APROVADO,
      },
      orderBy: {
        dataSolicitada: 'desc',
      },
    });

    console.log(`📋 Solicitações aprovadas encontradas: ${solicitacoesAprovadas.length}`);

    // Se já existir pelo menos uma troca aprovada, aplicar regra de 14 dias
    if (solicitacoesAprovadas.length > 0) {
      const ultimaTrocaAprovada = solicitacoesAprovadas[0];
      const dataUltimaTroca = parseDateToBrazilianTimezone(ultimaTrocaAprovada.dataSolicitada.toString());
      dataUltimaTroca.setHours(0, 0, 0, 0);

      // Criar data mínima (14 dias depois) no timezone do Brasil
      const dataMinima = new Date(dataUltimaTroca);
      dataMinima.setDate(dataMinima.getDate() + 14);
      dataMinima.setHours(0, 0, 0, 0);

      if (dataSolicitada < dataMinima) {
        console.log(`❌ Troca só pode ocorrer após 14 dias da última troca aprovada`);
        console.log(`   Última troca: ${dataUltimaTroca.toISOString()}`);
        console.log(`   Data mínima: ${dataMinima.toISOString()}`);
        console.log(`   Data solicitada: ${dataSolicitada.toISOString()}`);
        throw new BadRequestException(
          `A troca só pode ocorrer após 14 dias da última troca aprovada. Data mínima: ${dataMinima.toLocaleDateString('pt-BR')}`
        );
      }
    } else {
      console.log(`✅ Primeira troca do projeto - apenas validando que não é anterior ao dia atual`);
    }

    // Motivo é obrigatório para gerente
    if (!createDto.motivo || createDto.motivo.trim() === '') {
      console.log(`❌ Motivo é obrigatório`);
      throw new BadRequestException('Motivo é obrigatório');
    }

    // Salvar o scrum master atual do projeto antes de criar a solicitação
    const scrumMasterAnteriorId = projeto.scrumMasterId || null;
    console.log(`📝 Scrum Master anterior do projeto: ${scrumMasterAnteriorId}`);

    const changeRequest = await this.prisma.changeRequest.create({
      data: {
        projetoId: createDto.projetoId,
        solicitadoPorGerenteId: gerenteId,
        scrumMasterAnteriorId: scrumMasterAnteriorId,
        novoScrumMasterId: createDto.novoScrumMasterId,
        dataSolicitada: dataSolicitada,
        motivo: createDto.motivo,
        status: Status.PENDENTE,
      },
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    console.log(`✅ Solicitação de troca criada: ${changeRequest.id}`);
    return changeRequest;
  }

  async findAll() {
    console.log(`📋 Listando todas as solicitações`);
    const requests = await this.prisma.changeRequest.findMany({
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        aprovadoPorDiretor: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    return requests;
  }

  async findAllByStatus(status: Status) {
    console.log(`📋 Listando solicitações com status: ${status}`);
    const requests = await this.prisma.changeRequest.findMany({
      where: { status },
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        aprovadoPorDiretor: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    return requests;
  }

  async findAllByGerente(gerenteId: string) {
    console.log(`📋 Listando solicitações do gerente: ${gerenteId}`);
    const requests = await this.prisma.changeRequest.findMany({
      where: { solicitadoPorGerenteId: gerenteId },
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        aprovadoPorDiretor: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
      orderBy: { criadoEm: 'desc' },
    });

    return requests;
  }

  async approve(id: string, diretorId: string) {
    console.log(`✅ Aprovando solicitação: ${id}`);

    const request = await this.prisma.changeRequest.findUnique({
      where: { id },
      include: { projeto: true },
    });

    if (!request) {
      console.log(`❌ Solicitação não encontrada: ${id}`);
      throw new NotFoundException('Solicitação não encontrada');
    }

    if (request.status !== Status.PENDENTE) {
      console.log(`❌ Solicitação já foi processada: ${id}`);
      throw new BadRequestException('Solicitação já foi processada');
    }

    // Atualizar solicitação
    const updatedRequest = await this.prisma.changeRequest.update({
      where: { id },
      data: {
        status: Status.APROVADO,
        aprovadoPorDiretorId: diretorId,
      },
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        aprovadoPorDiretor: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    // Atualizar Scrum Master no projeto automaticamente
    await this.prisma.project.update({
      where: { id: request.projetoId },
      data: {
        scrumMasterId: request.novoScrumMasterId,
      },
    });

    console.log(`✅ Solicitação aprovada e Scrum Master atualizado: ${id}`);
    return updatedRequest;
  }

  async reject(id: string, rejectDto: RejectChangeRequestDto, diretorId: string) {
    console.log(`❌ Reprovar solicitação: ${id}`);

    const request = await this.prisma.changeRequest.findUnique({
      where: { id },
    });

    if (!request) {
      console.log(`❌ Solicitação não encontrada: ${id}`);
      throw new NotFoundException('Solicitação não encontrada');
    }

    if (request.status !== Status.PENDENTE) {
      console.log(`❌ Solicitação já foi processada: ${id}`);
      throw new BadRequestException('Solicitação já foi processada');
    }

    // Motivo de reprovação é obrigatório
    if (!rejectDto.motivoReprovacao || rejectDto.motivoReprovacao.trim() === '') {
      console.log(`❌ Motivo de reprovação é obrigatório`);
      throw new BadRequestException('Motivo de reprovação é obrigatório');
    }

    const updatedRequest = await this.prisma.changeRequest.update({
      where: { id },
      data: {
        status: Status.REPROVADO,
        motivoReprovacao: rejectDto.motivoReprovacao,
        aprovadoPorDiretorId: diretorId,
      },
      include: {
        projeto: {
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
        },
        solicitadoPorGerente: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        novoScrumMaster: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        scrumMasterAnterior: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
        aprovadoPorDiretor: {
          select: {
            id: true,
            nome: true,
            email: true,
            cargo: true,
          },
        },
      },
    });

    console.log(`✅ Solicitação reprovada: ${id}`);
    return updatedRequest;
  }
}


