import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ChangeRequestsService } from './change-requests.service';
import { CreateChangeRequestDto } from './dto/create-change-request.dto';
import { RejectChangeRequestDto } from './dto/reject-change-request.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role, Status } from '@prisma/client';

@ApiTags('change-requests')
@Controller('change')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class ChangeRequestsController {
  constructor(private readonly changeRequestsService: ChangeRequestsService) {}

  @Post()
  @Roles(Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Criar solicitação de troca de Scrum Master' })
  @ApiResponse({ status: 201, description: 'Solicitação criada com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  create(
    @Body() createDto: CreateChangeRequestDto,
    @CurrentUser() user: any,
  ) {
    return this.changeRequestsService.create(createDto, user.id);
  }

  @Get('all')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Listar todas as solicitações (logs)' })
  @ApiResponse({ status: 200, description: 'Lista completa de solicitações' })
  findAll() {
    return this.changeRequestsService.findAll();
  }

  @Get('status/:status')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Listar solicitações por status' })
  @ApiResponse({ status: 200, description: 'Lista de solicitações' })
  findAllByStatus(@Param('status') status: Status) {
    return this.changeRequestsService.findAllByStatus(status);
  }

  @Get('gerente')
  @Roles(Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Listar solicitações do gerente autenticado' })
  @ApiResponse({ status: 200, description: 'Lista de solicitações do gerente' })
  findAllByGerente(@CurrentUser() user: any) {
    return this.changeRequestsService.findAllByGerente(user.id);
  }

  @Patch(':id/approve')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Aprovar solicitação de troca' })
  @ApiResponse({ status: 200, description: 'Solicitação aprovada com sucesso' })
  @ApiResponse({ status: 404, description: 'Solicitação não encontrada' })
  approve(@Param('id') id: string, @CurrentUser() user: any) {
    return this.changeRequestsService.approve(id, user.id);
  }

  @Patch(':id/reject')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Reprovar solicitação de troca' })
  @ApiResponse({ status: 200, description: 'Solicitação reprovada com sucesso' })
  @ApiResponse({ status: 404, description: 'Solicitação não encontrada' })
  reject(
    @Param('id') id: string,
    @Body() rejectDto: RejectChangeRequestDto,
    @CurrentUser() user: any,
  ) {
    return this.changeRequestsService.reject(id, rejectDto, user.id);
  }
}


