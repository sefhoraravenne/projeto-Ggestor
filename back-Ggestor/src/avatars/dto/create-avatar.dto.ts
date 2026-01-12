import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateAvatarDto {
  @ApiProperty({ example: 'https://example.com/avatar.jpg' })
  @IsString()
  @IsNotEmpty({ message: 'URL é obrigatória' })
  url: string;

  @ApiProperty({ example: 'url', required: false, description: 'Tipo: url ou base64' })
  @IsString()
  @IsOptional()
  tipo?: string;
}




