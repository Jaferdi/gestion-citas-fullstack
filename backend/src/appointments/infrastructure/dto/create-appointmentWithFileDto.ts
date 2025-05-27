import { ApiProperty } from "@nestjs/swagger";
import { CreateAppointmentDto } from "./create-appointment.dto";

class CreateAppointmentWithFileDto extends CreateAppointmentDto {
@ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
    description: 'Appointment attachment file',
})
file?: any;
}

export { CreateAppointmentWithFileDto };
