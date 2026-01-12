import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Criar novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  create(@Body() createUserDto: CreateUserDto) {
    console.log('📥 POST /users - Criando usuário');
    console.log('Dados recebidos no controller:', JSON.stringify(createUserDto, null, 2));
    return this.usersService.create(createUserDto);
  }

  @Get()
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiResponse({ status: 200, description: 'Lista de usuários' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get('scrum-masters')
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Listar apenas Scrum Masters' })
  @ApiResponse({ status: 200, description: 'Lista de Scrum Masters' })
  findScrumMasters() {
    return this.usersService.findScrumMasters();
  }

  @Get(':id')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY) // Permitir que gerente atualize seu próprio avatar
  @ApiOperation({ summary: 'Atualizar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    console.log(`📥 PATCH /users/${id} - Atualizando usuário`);
    console.log('Dados recebidos no controller:', JSON.stringify(updateUserDto, null, 2));
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Remover usuário' })
  @ApiResponse({ status: 200, description: 'Usuário removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}

