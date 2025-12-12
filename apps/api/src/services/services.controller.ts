import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('services')
export class ServicesController {
    constructor(private servicesService: ServicesService) { }

    @Get('categories')
    async getCategories() {
        const categories = await this.servicesService.getCategories();
        return {
            message: '获取成功',
            data: categories,
        };
    }

    @Get()
    async getServices(@Query() query: any) {
        const result = await this.servicesService.getServices(query);
        return {
            message: '获取成功',
            data: result.services,
            pagination: result.pagination,
        };
    }

    @Get(':id')
    async getServiceDetail(@Param('id', ParseIntPipe) id: number) {
        const service = await this.servicesService.getServiceDetail(id);
        return {
            message: '获取成功',
            data: service,
        };
    }
}
