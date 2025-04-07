// domain/dto/update-room.dto.ts
import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateRoomDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsInt()
  @IsOptional()
  location?: number; 

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  staff?: number[]; 

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  appointments?: number[]; 
}
