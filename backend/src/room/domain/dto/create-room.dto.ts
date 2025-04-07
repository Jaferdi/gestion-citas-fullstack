// domain/dto/create-room.dto.ts
import { IsArray, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateRoomDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  address: string; 

  @IsInt()
  @IsNotEmpty()
  location: number;

  @IsArray()
  @IsInt({ each: true })
  @IsNotEmpty()
  staff: number[]; 
  @IsArray()
  @IsNotEmpty()
  @IsInt({ each: true })
  appointments: number[]; 
}
