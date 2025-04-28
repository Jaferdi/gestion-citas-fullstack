import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateOfficeDto } from './dto/create-office.dto';
import { UpdateOfficeDto } from './dto/update-office.dto';
import { officeRepositoryImpl } from './repositories/office.repository.impl';
import { CreateOfficeCase } from '../application/createOfficeCase.usecase';
import { UpdateOfficeUseCase } from '../application/updateOfficeCase.usecase';
import { DeleteOfficeCase } from '../application/deleteOfficeCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@ApiTags('Office')
@Controller('office')
export class OfficeController {
  constructor(
    private readonly createOfficeCase: CreateOfficeCase,
    private readonly officeRepository: officeRepositoryImpl,
    private readonly updateOfficeCase: UpdateOfficeUseCase,
    private readonly deleteOfficeCase: DeleteOfficeCase,
  ) {}

  // Create a new Office
  @Post('/create')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Create a new Office' })
  @ApiResponse({ status: 200, description: 'Office created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createOfficeDto: CreateOfficeDto) {
    return this.createOfficeCase.execute(createOfficeDto);
  }

  // Get all Office
  @Get()
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all Office' })
  @ApiResponse({ status: 200, description: 'List of all Office' })
  getAllOffice() {
    return this.officeRepository.getAllOffice();
  }

  // Get Office with relations
  @Get('/-with-relations')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get Office with relations' })
  @ApiResponse({ status: 200, description: 'Office with Relations' })
   getAllOfficeWithRelations(
      @Query('page') page: number = 1,
      @Query('limit') limit: number = 10
    ) {
      return this.officeRepository.getAllOfficeWithRelations(page, limit);
    }

  // Get Office with relations by ID
  @Get('/-with-relations/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get Office with relations' })
  @ApiResponse({ status: 200, description: 'Office with Relations' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Office to search',
    example: 1,
    type: Number,
  })
  getOfficeByWithAllRelationsBydId(@Param('id') id: number) {
    return this.officeRepository.getOfficeByIdWithAllRelations(id);
  }

  // Get Office by ID
  @Get('/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get Office by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Office', type: Number })
  @ApiResponse({ status: 200, description: 'Office found' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  getOfficeById(@Param('id') id: number) {
    return this.officeRepository.getOfficeById(id);
  }

  // Update Office
  @Put('/update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Update an existing Office' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Office to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Office updated' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  updateOffice(@Param('id') id: number, @Body() office: UpdateOfficeDto) {
    return this.updateOfficeCase.execute(id, office);
  }

  // Delete Office
  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Delete a Office' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Office to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Office deleted' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  deleteOffice(@Param('id') id: number) {
    return this.deleteOfficeCase.execute(id);
  }
}
