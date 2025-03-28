import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config';
import * as dotenv from "dotenv";
dotenv.config();
@Module({
  imports: [CONFIG_DATABASE()],
  controllers: [],
  providers: [],
})
export class AppModule {}
