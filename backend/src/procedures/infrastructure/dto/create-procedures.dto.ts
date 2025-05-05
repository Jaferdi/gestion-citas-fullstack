import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  IsEnum,
  IsDecimal,
} from 'class-validator';

export class CreateProcedureDto {
  @ApiProperty({
    example: 'Name Change',
    description: 'Updated title of the procedure',
  })
  @IsOptional()
  @IsString()
  title: string;

  @ApiProperty({
    example: 'New description of the procedure',
    description: 'Updated procedure details',
  })
  @IsOptional()
  @IsString()
  description: string;

  @ApiProperty({
    example: 'medium',
    description: 'Priority level of the procedure (low, medium, high)',
  })
  @IsOptional()
  @IsEnum(['low', 'medium', 'high'])
  priority: string;

  @ApiProperty({
    example: ['Passport'],
    description: 'List of required files for the procedure',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requiredFiles: string[];

  @ApiProperty({
    example: 150.00,
    description: 'Cost of the procedure',
  })
  @IsOptional()
  @IsDecimal({ decimal_digits: '2' })
  cost: number;

  @ApiProperty({ example: 1, description: 'Department ID' })
  @IsOptional()
  @IsNumber()
  department: number;

  @ApiProperty({ example: 1, description: 'Sub-department ID' })
  @IsOptional()
  @IsNumber()
  subdepartment: number;

  @ApiProperty({
    example: 1,
    description: 'Staff ID managing the procedure',
  })
  @IsOptional()
  @IsNumber()
  staff: number;
}
