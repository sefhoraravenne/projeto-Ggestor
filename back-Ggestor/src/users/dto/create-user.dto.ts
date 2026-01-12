import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, IsOptional, IsEnum } from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'João Silva' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({ example: 'joao@example.com', required: false })
  @IsEmail({}, { message: 'Email inválido' })
  @IsOptional()
  email?: string;

  @ApiProperty({ example: '123456', required: false })
  @IsString()
  @IsOptional()
  senha?: string;

  @ApiProperty({ enum: Role, example: Role.DIRETOR })
  @IsEnum(Role, { message: 'Cargo inválido' })
  @IsNotEmpty({ message: 'Cargo é obrigatório' })
  cargo: Role;

  @ApiProperty({ example: 'uuid-do-avatar', required: false })
  @IsString()
  @IsOptional()
  avatarId?: string;
}

