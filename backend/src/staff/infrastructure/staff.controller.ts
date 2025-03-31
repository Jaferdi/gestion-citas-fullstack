import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { UpdateStaffDto } from '../domain/dto/update-staff.dto';
import { StaffRepositoryImpl } from './repositories/staff.repository.impl';
import { CreateStaffCase } from '../application/createStaffCase.usecase';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('staff')
export class StaffController {
  constructor(private readonly createStaffCase: CreateStaffCase ) {}
  @ApiTags('Staff')
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  @Post("/create")
  create(@Body() createStaffDto: CreateStaffDto) {
    return this.createStaffCase.execute(createStaffDto);
  }

}
