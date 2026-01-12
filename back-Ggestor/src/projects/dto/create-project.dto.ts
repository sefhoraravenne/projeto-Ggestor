import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: 'Sistema de Gestão' })
  @IsString()
  @IsNotEmpty({ message: 'Título é obrigatório' })
  titulo: string;

  @ApiProperty({ example: 'Sistema completo de gestão de projetos' })
  @IsString()
  @IsNotEmpty({ message: 'Detalhes são obrigatórios' })
  detalhes: string;

  @ApiProperty({ example: 'uuid-do-gerente' })
  @IsUUID('4', { message: 'ID do gerente inválido' })
  @IsNotEmpty({ message: 'Gerente de Delivery é obrigatório' })
  gerenteDeliveryId: string;

  @ApiProperty({ example: 'uuid-do-scrum', required: false })
  @IsUUID('4', { message: 'ID do Scrum Master inválido' })
  @IsOptional()
  scrumMasterId?: string;

  @ApiProperty({ example: 'Motivo da troca', required: false })
  @IsString()
  @IsOptional()
  motivoTroca?: string;
}




