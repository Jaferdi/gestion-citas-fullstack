import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config';
import { StaffModule } from './staff/staff.module';
import * as dotenv from "dotenv";
dotenv.config();
@Module({
  imports: [CONFIG_DATABASE(), StaffModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
