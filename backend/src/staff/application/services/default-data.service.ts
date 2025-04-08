import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { CreateDefaultStaffCase } from 'src/staff/application/create-default-staff.usecase';
import { HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class DefaultDataService implements OnApplicationBootstrap {
  constructor(private readonly createDefaultStaff: CreateDefaultStaffCase) {}

  async onApplicationBootstrap() {
      await this.createDefaultStaff.execute();
  }
}
