import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, IsOptional, IsEnum } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserDto {
  @ApiProperty({ example: 'João Silva', required: false })
  @IsString()
  @IsOptional()
  nome?: string;

  @ApiProperty({ example: 'joao@example.com', required: false })
  @IsEmail({}, { message: 'Email inválido' })
  @IsOptional()
  email?: string;

  @ApiProperty({ example: '123456', required: false })
  @IsString()
  @IsOptional()
  senha?: string;

  @ApiProperty({ enum: Role, required: false })
  @IsEnum(Role, { message: 'Cargo inválido' })
  @IsOptional()
  cargo?: Role;

  @ApiProperty({ example: 'uuid-do-avatar', required: false })
  @IsString()
  @IsOptional()
  avatarId?: string;
}

