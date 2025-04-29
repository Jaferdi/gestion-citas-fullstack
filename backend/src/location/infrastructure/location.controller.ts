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
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { LocationRepositoryImpl } from './repositories/location.repository.impl';
import { CreateLocationCase } from '../application/createLocationCase.usecase';
import { UpdateLocationUseCase } from '../application/updateLocationCase.usecase';
import { DeleteLocationCase } from '../application/deleteLocationCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@ApiTags('Location')
@Controller('location')
export class LocationController {
  constructor(
    private readonly createLocationCase: CreateLocationCase,
    private readonly locationRepository: LocationRepositoryImpl,
    private readonly updateLocationCase: UpdateLocationUseCase,
    private readonly deleteLocationCase: DeleteLocationCase,
  ) {}

  // Create a new location
  @Post('/create')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Create a new location' })
  @ApiResponse({ status: 200, description: 'Location created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createlocationDto: CreateLocationDto) {
    return this.createLocationCase.execute(createlocationDto);
  }

  // Get all location
  @Get()
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all location' })
  @ApiResponse({ status: 200, description: 'List of all location' })
  getAllLocationPaginated(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10
  ) {
    return this.locationRepository.getAllLocationpaginated(page, limit);
  }

  @Get("all")
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all location' })
  @ApiResponse({ status: 200, description: 'List of all location' })
  getAllLocation(
  ) {
    return this.locationRepository.getAllLocation();
  }

  // Get location by postal code
  @Get('/postalCode/:postalCode')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get location by postalcode' })
  @ApiParam({
    name: 'postalCode',
    description: 'Postal code of the location',
    type: String,
  })
  @ApiResponse({ status: 200, description: 'location by position' })
  getlocationByPosition(@Param('postalCode') postalCode: string) {
    return this.locationRepository.getLocationBypostalCode(postalCode);
  }

  // Get location by ID
  @Get('/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get Location by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Location', type: Number })
  @ApiResponse({ status: 200, description: 'Location found' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  getlocationById(@Param('id') id: number) {
    return this.locationRepository.getLocationById(id);
  }

  // Update location
  @Put('/update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Update an existing location' })
  @ApiParam({
    name: 'id',
    description: 'ID of the location to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Location updated' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  updatelocation(@Param('id') id: number, @Body() location: UpdateLocationDto) {
    return this.updateLocationCase.execute(id, location);
  }

  // Delete location
  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Delete a Location' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Location to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Location deleted' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  deletelocation(@Param('id') id: number) {
    return this.deleteLocationCase.execute(id);
  }
}
