import { ApiProperty } from "@nestjs/swagger";
import { UpdateAppointmentDto } from "./update-appointment.dto";

class UpdateAppointmentWithFilesDto extends UpdateAppointmentDto {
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

export { UpdateAppointmentWithFilesDto };
