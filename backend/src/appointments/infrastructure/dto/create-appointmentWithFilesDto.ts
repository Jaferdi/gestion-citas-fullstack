import { ApiProperty } from "@nestjs/swagger";
import { CreateAppointmentDto } from "./create-appointment.dto";

class CreateAppointmentWithFilesDto extends CreateAppointmentDto {
  @ApiProperty({
    type: 'array',
    items: {
      type: 'string',
      format: 'binary',
    },
    required: false,
    description: 'Appointment attachment files (max 5)',
  })
  files?: any[];
}

export { CreateAppointmentWithFilesDto };
