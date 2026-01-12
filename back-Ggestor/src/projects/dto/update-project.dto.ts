import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID } from 'class-validator';

export class UpdateProjectDto {
  @ApiProperty({ example: 'Sistema de Gestão', required: false })
  @IsString()
  @IsOptional()
  titulo?: string;

  @ApiProperty({ example: 'Sistema completo de gestão de projetos', required: false })
  @IsString()
  @IsOptional()
  detalhes?: string;

  @ApiProperty({ example: 'uuid-do-gerente', required: false })
  @IsUUID('4', { message: 'ID do gerente inválido' })
  @IsOptional()
  gerenteDeliveryId?: string;

  @ApiProperty({ example: 'uuid-do-scrum', required: false })
  @IsUUID('4', { message: 'ID do Scrum Master inválido' })
  @IsOptional()
  scrumMasterId?: string;

  @ApiProperty({ example: 'Motivo da troca', required: false })
  @IsString()
  @IsOptional()
  motivoTroca?: string;
}




