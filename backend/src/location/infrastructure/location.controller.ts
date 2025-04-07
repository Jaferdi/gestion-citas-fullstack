import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { CreateLocationDto } from '../domain/dto/create-location.dto';
import { UpdateLocationDto } from '../domain/dto/update-location.dto';
import { LocationRepositoryImpl } from './repositories/location.repository.impl';
import { CreateLocationCase } from '../application/createLocationCase.usecase';
import { UpdateLocationUseCase } from '../application/updateLocationCase.usecase';
import { DeleteLocationCase } from '../application/deleteLocationCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('location')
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
  @ApiOperation({ summary: 'Create a new location' })
  @ApiResponse({ status: 200, description: 'Location created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createlocationDto: CreateLocationDto) {
    return this.createLocationCase.execute(createlocationDto);
  }

  // Get all location 
  @Get()
  @ApiOperation({ summary: 'Get all location' })
  @ApiResponse({ status: 200, description: 'List of all location' })
  getAlllocation() {
    return this.locationRepository.getAllLocation();
  }

  // Get location by postal code
  @Get('/postalCode/:postalCode')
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
  @ApiOperation({ summary: 'Get Location by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Location', type: Number })
  @ApiResponse({ status: 200, description: 'Location found' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  getlocationById(@Param('id') id: number) {
    return this.locationRepository.getLocationById(id);
  }

  // Update location
  @Put('/update/:id')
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
