import { Controller, Get, Post, Body, UseGuards, Request, Query, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService) { }

    @Get()
    async getAllTasks(@Query('type') type?: string) {
        const tasks = await this.tasksService.getAllTasks(type);
        return {
            message: '获取成功',
            data: tasks,
        };
    }

    @Get('daily')
    async getDailyTasks() {
        const tasks = await this.tasksService.getDailyTasks();
        return {
            message: '获取成功',
            data: tasks,
        };
    }

    @Get('progress')
    @UseGuards(JwtAuthGuard)
    async getUserTaskProgress(@Request() req) {
        const progress = await this.tasksService.getUserTaskProgress(req.user.id);
        return {
            message: '获取成功',
            data: progress,
        };
    }

    @Post('complete')
    @UseGuards(JwtAuthGuard)
    async completeTask(
        @Request() req,
        @Body('taskId', ParseIntPipe) taskId: number,
    ) {
        const record = await this.tasksService.completeTask(req.user.id, taskId);
        return {
            message: '任务完成',
            data: record,
        };
    }
}
