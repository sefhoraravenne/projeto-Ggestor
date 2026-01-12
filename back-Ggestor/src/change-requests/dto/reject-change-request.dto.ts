import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class RejectChangeRequestDto {
  @ApiProperty({ example: 'Solicitação não atende aos critérios necessários' })
  @IsString()
  @IsNotEmpty({ message: 'Motivo de reprovação é obrigatório' })
  motivoReprovacao: string;
}




