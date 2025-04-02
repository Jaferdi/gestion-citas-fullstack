// import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
// import * as bcrypt from 'bcrypt';
// import { StaffRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';
// import { UpdateStaffDto } from '../domain/dto/update-procedures.dto';
// import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
// import { StaffEntity } from '../domain/entities/procedures.entity';
// import { SubDepartmentRepositoryImpl } from 'src/departament copy/infrastructure/repositories/subDepartment.repository.impl';

// @Injectable()
// export class UpdateStaffUseCase {
//   constructor(
//     private readonly staffRepository: StaffRepositoryImpl,
//     private readonly departmentRepository: DepartamentRepositoryImpl,
//     private readonly subdepartmentRepository: SubDepartmentRepositoryImpl,
//   ) {}

//   async execute(id: number, staffDto: UpdateStaffDto): Promise<StaffEntity> {
//     const staff = await this.staffRepository.getStaffById(id);
//     if (!staff) {
//       throw new HttpException(`Staff with id ${id} not found`, HttpStatus.NOT_FOUND);
//     }

//     let departmentId = staff.department?.id;
//     if (staffDto.department) {
//       const department = await this.departmentRepository.getDepartmentById(staffDto.department);
//       if (!department) {
//         throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
//       }
//       departmentId = department.id;
//     }

//     let subdepartmentId = staff.subdepartment?.id;
//     if (staffDto.subdepartment) {
//       const subdepartment = await this.subdepartmentRepository.getSubDepartmentById(staffDto.subdepartment);
//       if (!subdepartment) {
//         throw new HttpException('SubDepartment not found', HttpStatus.NOT_FOUND);
//       }
//       subdepartmentId = subdepartment.id;
//     }

//     const password = staffDto.password ? await bcrypt.hash(staffDto.password, 10) : staff.password;

//     const updatedData = {
//       ...staffDto,
//       password,
//       department: departmentId,
//       subdepartment: subdepartmentId,
//     };

//     const updatedStaff = await this.staffRepository.updateStaff(id, updatedData);
//     if (!updatedStaff) {
//       throw new HttpException(`Failed to update staff with id ${id}`, HttpStatus.INTERNAL_SERVER_ERROR);
//     }

//     return updatedStaff;
//   }
// }
