import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  IsEnum,
} from 'class-validator';

export class UpdateProcedureDto {
  @ApiPropertyOptional({
    example: 'Name Change',
    description: 'Updated title of the procedure',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({
    example: 'New description of the procedure',
    description: 'Updated procedure details',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 'in progress',
    description: 'Updated procedure status (pending, in progress, completed)',
  })
  @IsOptional()
  @IsEnum(['pending', 'in progress', 'completed'])
  status?: string;

  @ApiPropertyOptional({
    example: ['Passport', 'Residence Permit'],
    description: 'Updated list of required files for the procedure',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requiredFiles?: string[];

  @ApiPropertyOptional({
    example: ['new_document.pdf'],
    description: 'Updated list of files uploaded by the user',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  uploadedFiles?: string[];

  @ApiPropertyOptional({ example: 2, description: 'Updated department ID' })
  @IsOptional()
  @IsNumber()
  departmentId?: number;

  @ApiPropertyOptional({ example: 3, description: 'Updated sub-department ID' })
  @IsOptional()
  @IsNumber()
  subdepartmentId?: number;

  @ApiPropertyOptional({
    example: 10,
    description: 'Updated user ID requesting the procedure',
  })
  @IsOptional()
  @IsNumber()
  userId?: number;

  @ApiPropertyOptional({
    example: 6,
    description: 'Updated staff ID managing the procedure',
  })
  @IsOptional()
  @IsNumber()
  staffId?: number;
}
