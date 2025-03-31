import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { UpdateStaffDto } from "../domain/dto/update-staff.dto";
import { StaffRepositoryImpl } from "../infrastructure/repositories/staff.repository.impl";
@Injectable()
export class UpdateStaffUseCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(id: number , staff: UpdateStaffDto) {
    const staffUpdate = await this.staffRepository.getStaffById(id);
    if (!staffUpdate) {
     throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
    }
        await this.staffRepository.updateStaff(id,staff);
    return 'Staff updated successfully';
  }
}