import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findOne(id: number) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                phone: true,
                nickname: true,
                avatar: true,
                email: true,
                role: true,
                level: true,
                points: true,
                inviteCode: true,
                city: true,
                isActive: true,
                isVerified: true,
                createdAt: true,
                lastLoginAt: true,
            },
        });

        if (!user) {
            throw new NotFoundException('用户不存在');
        }

        return user;
    }

    async update(id: number, updateData: any) {
        return this.prisma.user.update({
            where: { id },
            data: updateData,
            select: {
                id: true,
                nickname: true,
                avatar: true,
                email: true,
                level: true,
                points: true,
            },
        });
    }

    async getUserTasks(userId: number, type?: string) {
        const where: any = { userId };
        if (type) {
            where.task = { type };
        }

        return this.prisma.userTaskRecord.findMany({
            where,
            include: {
                task: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async getUserRewards(userId: number) {
        return this.prisma.userRewardRecord.findMany({
            where: { userId },
            include: {
                reward: true,
            },
            orderBy: {
                claimedAt: 'desc',
            },
        });
    }

    async getUserOrders(userId: number, status?: string) {
        const where: any = { userId };
        if (status) {
            where.status = status;
        }

        return this.prisma.order.findMany({
            where,
            include: {
                service: true,
                merchant: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async addPoints(userId: number, points: number) {
        return this.prisma.user.update({
            where: { id: userId },
            data: {
                points: {
                    increment: points,
                },
            },
        });
    }
}
