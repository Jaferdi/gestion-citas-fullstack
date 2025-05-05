import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  IsEnum,
  IsDecimal,
} from 'class-validator';

export class UpdateProcedureDto {
  @ApiProperty({
    example: 'Name Change',
    description: 'Updated title of the procedure',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    example: 'New description of the procedure',
    description: 'Updated procedure details',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'medium',
    description: 'Priority level of the procedure (low, medium, high)',
  })
  @IsOptional()
  @IsEnum(['low', 'medium', 'high'])
  priority?: string;

  @ApiProperty({
    example: 'active',
    description: 'Procedure availability status (active, inactive, draft)',
  })
  @IsOptional()
  @IsEnum(['active', 'inactive', 'draft'])
  availability?: string;

  @ApiProperty({
    example: ['Passport', 'Residence Permit'],
    description: 'Updated list of required files for the procedure',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requiredFiles?: string[];

  @ApiProperty({
    example: 150.00,
    description: 'Cost of the procedure',
  })
  @IsOptional()
  @IsDecimal({ decimal_digits: '2' })
  cost?: number;

  @ApiProperty({ example: 2, description: 'Updated department ID' })
  @IsOptional()
  @IsNumber()
  department?: number;

  @ApiProperty({ example: 3, description: 'Updated sub-department ID' })
  @IsOptional()
  @IsNumber()
  subdepartment?: number;

  @ApiProperty({
    example: 6,
    description: 'Updated staff ID managing the procedure',
  })
  @IsOptional()
  @IsNumber()
  staff?: number;
}
