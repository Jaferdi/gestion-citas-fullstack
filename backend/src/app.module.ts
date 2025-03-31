import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config';
import { StaffModule } from './staff/staff.module';
import { UsersModule } from './users/users.module';
import { DepartamentModule } from './departament/departament.module';
import * as dotenv from "dotenv";
dotenv.config();
@Module({
  imports: [CONFIG_DATABASE(), UsersModule,StaffModule, DepartamentModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
