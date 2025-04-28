import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class UpdateLocationDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the location',
    example: 'Granada',
  })
  name?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The postal code of the location',
    example: '18100',
  })
  postalCode?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The autonomous community of the location',
    example: 'Andalucía',
  })
  autonomous_community?: string;

}
