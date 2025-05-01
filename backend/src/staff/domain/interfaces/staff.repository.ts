import { CreateStaffDto } from '../../infrastructure/dto/create-staff.dto';
import { UpdateStaffDto } from '../../infrastructure/dto/update-staff.dto';
import { StaffEntity } from '../../infrastructure/entities/staff.entity';

export interface StaffRepository {
  createStaff(Staff: CreateStaffDto): Promise<StaffEntity>;
  getAllStaff(): Promise<StaffEntity[]>;
  getStaffById(id: number): Promise<StaffEntity | null>;
  updateStaff(id: number, Staff: UpdateStaffDto): Promise<StaffEntity | null>;
  deleteStaffById(id: number): Promise<void>;
  getStaffByEmail(email: string): Promise<StaffEntity | null>;
  getStaffByPosition(position: string): Promise<StaffEntity[]>;
  getAllStaffPaginated(
    page,
    limit,
  ): Promise<{
    data: StaffEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
}
