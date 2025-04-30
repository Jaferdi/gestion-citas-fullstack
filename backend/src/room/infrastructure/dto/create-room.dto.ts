// domain/dto/create-room.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { CreateStaffDto } from 'src/staff/infrastructure/dto/create-staff.dto';

export class CreateRoomDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The name of the room',
    example: 'Room 101',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The address of the room',
    example: '123 Main St, Granada',
  })
  address: string;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The location ID of the room',
    example: 1,
  })
  location: number;
}
