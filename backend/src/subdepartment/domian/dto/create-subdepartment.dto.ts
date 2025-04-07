// src/subdepartments/dto/create-subdepartment.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
} from 'class-validator';

export class CreateSubDepartmentDto {
  @ApiProperty({
    description: 'Name of the subdepartment',
    example: 'Human Resources',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Description of the subdepartment',
    example: 'Management of personnel',
    required: false,
  })
  @IsOptional()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Phone number of the subdepartment',
    example: '+1234567890',
    required: false,
  })
  @IsOptional()
  @IsPhoneNumber()
  phoneNumber: string;

  @ApiProperty({
    description: 'Unique code for the subdepartment',
    example: 'HR001',
  })
  @IsNotEmpty()
  @IsString()
  code: string;

  @ApiProperty({
    description:
      'ID of the parent department to which this subdepartment belongs',
    example: 1,
  })
  @IsNotEmpty()
  department: number;
}
