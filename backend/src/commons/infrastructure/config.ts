// src/config/typeorm.config.ts
import { TypeOrmModule} from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import EnvConfig from './config-database';

dotenv.config(); 


export const CONFIG_DATABASE = () =>
  TypeOrmModule.forRoot({
      type: EnvConfig.dbType,
      host: EnvConfig.dbHost,
      port: EnvConfig.dbPort,
      username: EnvConfig.dbUsername,
      password: EnvConfig.dbPassword,
      database: EnvConfig.dbDatabase,
      synchronize: EnvConfig.typeormSynchronize,
      entities: EnvConfig.typeormEntities,
      logging: EnvConfig.loggin,
    });