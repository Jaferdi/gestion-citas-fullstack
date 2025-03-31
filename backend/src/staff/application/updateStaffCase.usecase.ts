import { UpdateStaffDto } from "../domain/dto/update-staff.dto";
import { StaffRepositoryImpl } from "../infrastructure/repositories/staff.repository.impl";
export class UpdateUserUseCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(id: number , user: UpdateStaffDto) {
    const staffUpdate = await this.staffRepository.getStaffById(id);
    if (!staffUpdate) {
      throw new Error(`User with id ${id} not found`);
    }
        await this.staffRepository.updateStaff(id,user);
    
  }
}