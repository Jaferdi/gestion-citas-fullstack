import { CreateStaffDto } from "../dto/create-procedures.dto";
import { UpdateStaffDto } from "../dto/update-procedures.dto";
import { StaffEntity } from "../entities/procedures.entity";

export interface StaffRepository {
  createStaff(Staff: CreateStaffDto): Promise<StaffEntity>;
  getAllStaff(): Promise<StaffEntity[]>;
  getStaffById(id: number): Promise<StaffEntity |null>;
  updateStaff(id: number, Staff: UpdateStaffDto): Promise<StaffEntity|null>;
  deleteStaffById(id: number): Promise<void>;
  getStaffByEmail(email: string): Promise<StaffEntity | null>;
  getStaffByPosition(position: string): Promise<StaffEntity[]>;
}