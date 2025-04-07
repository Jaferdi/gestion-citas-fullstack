// domain/dto/update-room.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateRoomDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The name of the room',
    example: 'Room 101',
  })
  name?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'The address of the room',
    example: '123 Main St, Granada',
  })
  address?: string;

  @IsInt()
  @IsOptional()
  @ApiProperty({
      description: 'The location ID of the room',
      example: 1,
    })
  location?: number; 

}
