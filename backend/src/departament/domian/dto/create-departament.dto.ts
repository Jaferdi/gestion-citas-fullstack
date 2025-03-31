import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber} from 'class-validator';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';

export class CreateDepartamentDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The name of the department',
        example: 'Human Resources',
    })
    name: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The description of the department',
        example: 'Handles recruitment and employee relations',
    })
    description: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The phone number of the departament',
        example: '+1234567890',
    })
    phoneNumber: string;

    @IsNumber()
    @IsNotEmpty()
    staffIds: number[];

}