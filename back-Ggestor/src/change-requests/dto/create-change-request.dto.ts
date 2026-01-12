import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsUUID, IsDateString } from 'class-validator';

export class CreateChangeRequestDto {
  @ApiProperty({ example: 'uuid-do-projeto' })
  @IsUUID('4', { message: 'ID do projeto inválido' })
  @IsNotEmpty({ message: 'ID do projeto é obrigatório' })
  projetoId: string;

  @ApiProperty({ example: 'uuid-do-novo-scrum' })
  @IsUUID('4', { message: 'ID do novo Scrum Master inválido' })
  @IsNotEmpty({ message: 'ID do novo Scrum Master é obrigatório' })
  novoScrumMasterId: string;

  @ApiProperty({ example: '2024-12-25' })
  @IsDateString({}, { message: 'Data inválida' })
  @IsNotEmpty({ message: 'Data solicitada é obrigatória' })
  dataSolicitada: string;

  @ApiProperty({ example: 'Necessidade de troca por motivos técnicos' })
  @IsString()
  @IsNotEmpty({ message: 'Motivo é obrigatório' })
  motivo: string;
}




