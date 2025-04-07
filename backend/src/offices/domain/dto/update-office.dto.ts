import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber} from 'class-validator';

export class UpdateOfficeDto {
  @IsOptional()
   @IsString()
   @ApiProperty({
     description: 'The name of the office',
     example: 'Granada-office',
   })
   name?: string;
 
   @IsOptional()
   @IsString()
   @ApiProperty({
     description: 'The name of the office',
     example: 'Granada',
   })
   description?: string;
   @IsOptional()
   @IsString()
   @ApiProperty({
     description: 'The floor of the office',
     example: '1st',
   })
   floor?: string;
   @IsOptional()
   @IsString()
   @ApiProperty({
     description: 'The phone of the office',
     example: '114124124',
   })
   phone?: string;
 
   @IsOptional()
   @IsNumber()
   @ApiProperty({
     description: 'The location id of the office',
     example: 1,
   })
   location?: number;
 
   @IsOptional()
   @IsNumber()
   @ApiProperty({
     description: 'The derpartment ID of the location',
     example: 1,
   })
   department?: number;
}
