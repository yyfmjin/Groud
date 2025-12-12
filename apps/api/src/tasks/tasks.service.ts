import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class TasksService {
    constructor(
        private prisma: PrismaService,
        private usersService: UsersService,
    ) { }

    async getAllTasks(type?: string) {
        const where: any = { isActive: true };
        if (type) {
            where.type = type;
        }

        return this.prisma.task.findMany({
            where,
            orderBy: { sortOrder: 'asc' },
        });
    }

    async getDailyTasks() {
        return this.getAllTasks('DAILY');
    }

    async getUserTaskProgress(userId: number) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return this.prisma.userTaskRecord.findMany({
            where: {
                userId,
                createdAt: {
                    gte: today,
                },
            },
            include: {
                task: true,
            },
        });
    }

    async completeTask(userId: number, taskId: number) {
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
        });

        if (!task || !task.isActive) {
            throw new Error('任务不存在或已下架');
        }

        // 检查今天是否已完成
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existingRecord = await this.prisma.userTaskRecord.findFirst({
            where: {
                userId,
                taskId,
                createdAt: {
                    gte: today,
                },
                isCompleted: true,
            },
        });

        if (existingRecord) {
            throw new Error('今天已完成此任务');
        }

        // 创建或更新任务记录
        const record = await this.prisma.userTaskRecord.create({
            data: {
                userId,
                taskId,
                progress: 100,
                isCompleted: true,
                completedAt: new Date(),
                rewardClaimed: true,
                claimedAt: new Date(),
            },
        });

        // 奖励积分
        await this.usersService.addPoints(userId, task.rewardPoints);

        // 创建通知
        await this.prisma.notification.create({
            data: {
                userId,
                type: 'TASK',
                title: '任务完成',
                content: `恭喜！您完成了任务"${task.name}"，获得${task.rewardPoints}积分`,
            },
        });

        return record;
    }
}
