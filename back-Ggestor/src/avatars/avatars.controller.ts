import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { AvatarsService } from './avatars.service';
import { CreateAvatarDto } from './dto/create-avatar.dto';
import { UpdateAvatarDto } from './dto/update-avatar.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { multerOptions } from './interceptors/file-upload.interceptor';

@ApiTags('avatars')
@Controller('avatars')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AvatarsController {
  constructor(private readonly avatarsService: AvatarsService) {}

  @Post()
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY)
  @UseInterceptors(FileInterceptor('file', multerOptions))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiOperation({ summary: 'Criar novo avatar (upload de arquivo)' })
  @ApiResponse({ status: 201, description: 'Avatar criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  create(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Arquivo não fornecido');
    }

    const url = `/uploads/${file.filename}`;
    return this.avatarsService.create({
      url,
      tipo: 'file',
    });
  }

  @Post('base64')
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Criar avatar a partir de base64 (legado)' })
  @ApiResponse({ status: 201, description: 'Avatar criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  createFromBase64(@Body() createAvatarDto: CreateAvatarDto) {
    return this.avatarsService.create(createAvatarDto);
  }

  @Get()
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Listar todos os avatares' })
  @ApiResponse({ status: 200, description: 'Lista de avatares' })
  findAll() {
    return this.avatarsService.findAll();
  }

  @Get(':id')
  @Roles(Role.DIRETOR, Role.GERENTE_DELIVERY)
  @ApiOperation({ summary: 'Buscar avatar por ID' })
  @ApiResponse({ status: 200, description: 'Avatar encontrado' })
  @ApiResponse({ status: 404, description: 'Avatar não encontrado' })
  findOne(@Param('id') id: string) {
    return this.avatarsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Atualizar avatar' })
  @ApiResponse({ status: 200, description: 'Avatar atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Avatar não encontrado' })
  update(@Param('id') id: string, @Body() updateAvatarDto: UpdateAvatarDto) {
    return this.avatarsService.update(id, updateAvatarDto);
  }

  @Delete(':id')
  @Roles(Role.DIRETOR)
  @ApiOperation({ summary: 'Remover avatar' })
  @ApiResponse({ status: 200, description: 'Avatar removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Avatar não encontrado' })
  @ApiResponse({ status: 400, description: 'Avatar está em uso' })
  remove(@Param('id') id: string) {
    return this.avatarsService.remove(id);
  }
}
