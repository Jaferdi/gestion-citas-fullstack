import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config';
import { UsersModule } from './users/users.module';
import * as dotenv from "dotenv";
dotenv.config();
@Module({
  imports: [CONFIG_DATABASE(), UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
