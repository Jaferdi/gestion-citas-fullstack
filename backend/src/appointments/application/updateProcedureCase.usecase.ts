// import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
// import { ProceduresRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
// import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
// import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
// import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
// import { ProceduresEntity } from '../domain/entities/appointment.entity';
// import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
// import { UpdateProcedureDto } from '../domain/dto/update-appointment.dto';

// @Injectable()
// export class UpdateProcedureUseCase {
//   constructor(
//     private readonly procedureRepository: ProceduresRepositoryImpl,
//     private readonly userRepository: UserRepositoryImpl,
//     private readonly staffRepository: StaffRepositoryImpl,
//     private readonly departmentRepository: DepartamentRepositoryImpl,
//     private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
//   ) {}

//   async execute(
//     id: number,
//     procedureDto: UpdateProcedureDto,
//   ): Promise<ProceduresEntity> {
//     const procedure = await this.procedureRepository.getProcedureById(id);
//     if (!procedure) {
//       throw new HttpException(
//         `Procedure with id ${id} not found`,
//         HttpStatus.NOT_FOUND,
//       );
//     }

//     if (procedureDto.department) {
//       const department = await this.departmentRepository.getDepartmentById(
//         procedureDto.department,
//       );
//       if (!department) {
//         throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
//       }
//     }

//     if (procedureDto.subdepartment) {
//       const subdepartment =
//         await this.subDepartmentRepository.getSubDepartmentById(
//           procedureDto.subdepartment,
//         );
//       if (!subdepartment) {
//         throw new HttpException(
//           'SubDepartment not found',
//           HttpStatus.NOT_FOUND,
//         );
//       }
//     }

//     if (procedureDto.user) {
//       const user = await this.userRepository.getUserById(procedureDto.user);
//       if (!user) {
//         throw new HttpException('User not found', HttpStatus.NOT_FOUND);
//       }
//     }

//     if (procedureDto.staff) {
//       const staff = await this.staffRepository.getStaffById(procedureDto.staff);
//       if (!staff) {
//         throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
//       }
//     }

//     const updatedData = {
//       title: procedureDto.title ?? procedure.title,
//       description: procedureDto.description ?? procedure.description,
//       status: procedureDto.status ?? procedure.status,
//       requiredFiles: procedureDto.requiredFiles ?? procedure.requiredFiles,
//       uploadedFiles: procedureDto.uploadedFiles ?? procedure.uploadedFiles,
//       department: procedureDto.department ?? procedure.department?.id,
//       subdepartment: procedureDto.subdepartment ?? procedure.subdepartment?.id,
//       user: procedureDto.user ?? procedure.user?.id,
//       staff: procedureDto.staff ?? procedure.staff?.id,
//     };

//     const updatedProcedure = await this.procedureRepository.updateProcedures(
//       id,
//       updatedData,
//     );

//     if (!updatedProcedure) {
//       throw new HttpException(
//         `Failed to update Procedure with id ${id}`,
//         HttpStatus.INTERNAL_SERVER_ERROR,
//       );
//     }

//     return updatedProcedure;
//   }
// }
