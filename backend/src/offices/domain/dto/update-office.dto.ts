import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateOfficeDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: 'The name of the location',
    example: '1',
  })
  name?: string;
  @ApiProperty({
    description: 'The location ID of the location',
    example: '1',
  })
  @IsOptional()
  @IsNumber()
  location?: number;
  @ApiProperty({
    description: 'The derpartment ID of the location',
    example: '1',
  })
  @IsOptional()
  @IsNumber()
  department?: number;
}
