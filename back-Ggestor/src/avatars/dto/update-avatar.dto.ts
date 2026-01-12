import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class UpdateAvatarDto {
  @ApiProperty({ example: 'https://example.com/avatar.jpg', required: false })
  @IsString()
  @IsOptional()
  url?: string;

  @ApiProperty({ example: 'url', required: false, description: 'Tipo: url ou base64' })
  @IsString()
  @IsOptional()
  tipo?: string;
}




