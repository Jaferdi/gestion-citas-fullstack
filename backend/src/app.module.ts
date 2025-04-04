import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config-database';
import { StaffModule } from './staff/staff.module';
import { UsersModule } from './users/users.module';
import { DepartamentModule } from './departament/departament.module';
import * as dotenv from "dotenv";
import { SubDeparmentModule } from './subdepartment/subDepartment.module';
import { ProcedureModule } from './procedures/procedures.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { CodeGenerationService } from './commons/infrastructure/services/code-generation.service';
import { AuthModule } from './auth/auth.module';
import { MulterModule } from '@nestjs/platform-express';
dotenv.config();
@Module({
  imports: [CONFIG_DATABASE(), UsersModule,StaffModule, DepartamentModule,SubDeparmentModule,ProcedureModule,AppointmentsModule, AuthModule , MulterModule],
  controllers: [],
  providers: [CodeGenerationService],
})
export class AppModule {}
