import { Controller, Get, Post, Put, Body, Param, UseGuards, Request, ParseIntPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateOrderDto } from './dto/order.dto';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
    constructor(private ordersService: OrdersService) { }

    @Post()
    async createOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
        const order = await this.ordersService.createOrder(req.user.id, createOrderDto);
        return {
            message: '下单成功',
            data: order,
        };
    }

    @Get(':id')
    async getOrder(@Request() req, @Param('id', ParseIntPipe) id: number) {
        const order = await this.ordersService.getOrder(id, req.user.id);
        return {
            message: '获取成功',
            data: order,
        };
    }

    @Put(':id/cancel')
    async cancelOrder(@Request() req, @Param('id', ParseIntPipe) id: number) {
        const order = await this.ordersService.cancelOrder(id, req.user.id);
        return {
            message: '取消成功',
            data: order,
        };
    }
}
