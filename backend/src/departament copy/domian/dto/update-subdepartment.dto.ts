// src/subdepartments/dto/update-subdepartment.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsPhoneNumber } from 'class-validator';

export class UpdateSubDepartmentDto {
  @ApiProperty({
    description: 'Name of the subdepartment',
    example: 'Human Resources',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Description of the subdepartment',
    example: 'Management of personnel',
    
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Phone number of the subdepartment',
    example: '+1234567890',
  })
  @IsOptional()
  @IsPhoneNumber()
  phoneNumber?: string;

  @ApiProperty({
    description: 'Unique code for the subdepartment',
    example: 'HR001',
  })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'ID of the parent department to which this subdepartment belongs',
    example: 1,
  })
  @IsOptional()
  departmentId?: number;
}
