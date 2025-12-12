import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { CitiesService } from './cities.service';

@Controller('cities')
export class CitiesController {
    constructor(private citiesService: CitiesService) { }

    @Get()
    async getAllCities() {
        const cities = await this.citiesService.getAllCities();
        return {
            message: '获取成功',
            data: cities,
        };
    }

    @Get('hot')
    async getHotCities() {
        const cities = await this.citiesService.getHotCities();
        return {
            message: '获取成功',
            data: cities,
        };
    }

    @Get(':id')
    async getCityById(@Param('id', ParseIntPipe) id: number) {
        const city = await this.citiesService.getCityById(id);
        return {
            message: '获取成功',
            data: city,
        };
    }

    @Get(':id/profile')
    async getCityProfile(@Param('id', ParseIntPipe) id: number) {
        const profile = await this.citiesService.getCityProfile(id);
        return {
            message: '获取成功',
            data: profile,
        };
    }

    @Get(':id/events')
    async getCityEvents(@Param('id', ParseIntPipe) id: number) {
        const events = await this.citiesService.getCityEvents(id);
        return {
            message: '获取成功',
            data: events,
        };
    }
}
