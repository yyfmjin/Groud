import { Controller, Get, Query, Param, ParseIntPipe, ParseFloatPipe } from '@nestjs/common';
import { LocationsService } from './locations.service';

@Controller('locations')
export class LocationsController {
    constructor(private locationsService: LocationsService) { }

    @Get('nearby')
    async getNearbyLocations(
        @Query('lat', ParseFloatPipe) lat: number,
        @Query('lon', ParseFloatPipe) lon: number,
        @Query('radius') radius?: number,
        @Query('type') type?: string,
    ) {
        const locations = await this.locationsService.getNearbyLocations(
            lat,
            lon,
            radius ? parseFloat(radius.toString()) : 5,
            type,
        );
        return {
            message: '获取成功',
            data: locations,
        };
    }

    @Get('city/:cityId')
    async getLocationsByCity(
        @Param('cityId', ParseIntPipe) cityId: number,
        @Query('type') type?: string,
    ) {
        const locations = await this.locationsService.getLocationsByCity(cityId, type);
        return {
            message: '获取成功',
            data: locations,
        };
    }

    @Get(':id')
    async getLocationDetail(@Param('id', ParseIntPipe) id: number) {
        const location = await this.locationsService.getLocationDetail(id);
        return {
            message: '获取成功',
            data: location,
        };
    }
}
