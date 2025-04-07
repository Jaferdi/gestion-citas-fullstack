import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateOfficeDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the office',
    example: 'Granada-office',
  })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the office',
    example: 'Granada',
  })
  description: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The floor of the office',
    example: '1',
  })
  floor: string;
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The phone of the office',
    example: '114124124',
  })
  phone: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'The location id of the office',
    example: '1',
  })
  location: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'The derpartment ID of the location',
    example: '1',
  })
  department: number;
}
