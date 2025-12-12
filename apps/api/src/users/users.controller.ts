import { Controller, Get, Put, Body, UseGuards, Request, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateProfileDto } from './dto/user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('profile')
    async getProfile(@Request() req) {
        const user = await this.usersService.findOne(req.user.id);
        return {
            message: '获取成功',
            data: user,
        };
    }

    @Put('profile')
    async updateProfile(@Request() req, @Body() updateProfileDto: UpdateProfileDto) {
        const user = await this.usersService.update(req.user.id, updateProfileDto);
        return {
            message: '更新成功',
            data: user,
        };
    }

    @Get('tasks')
    async getTasks(@Request() req, @Query('type') type?: string) {
        const tasks = await this.usersService.getUserTasks(req.user.id, type);
        return {
            message: '获取成功',
            data: tasks,
        };
    }

    @Get('rewards')
    async getRewards(@Request() req) {
        const rewards = await this.usersService.getUserRewards(req.user.id);
        return {
            message: '获取成功',
            data: rewards,
        };
    }

    @Get('orders')
    async getOrders(@Request() req, @Query('status') status?: string) {
        const orders = await this.usersService.getUserOrders(req.user.id, status);
        return {
            message: '获取成功',
            data: orders,
        };
    }
}
