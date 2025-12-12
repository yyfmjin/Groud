import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServicesService {
    constructor(private prisma: PrismaService) { }

    async getCategories() {
        return this.prisma.serviceCategory.findMany({
            where: { isActive: true },
            orderBy: { sortOrder: 'asc' },
        });
    }

    async getServices(filters: any = {}) {
        const { categoryId, cityId, search, page = 1, limit = 20 } = filters;

        const where: any = { isActive: true };

        if (categoryId) {
            where.categoryId = parseInt(categoryId);
        }

        if (cityId) {
            where.merchant = { cityId: parseInt(cityId) };
        }

        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }

        const [services, total] = await Promise.all([
            this.prisma.serviceItem.findMany({
                where,
                include: {
                    category: true,
                    merchant: {
                        select: {
                            id: true,
                            name: true,
                            rating: true,
                            city: true,
                        },
                    },
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { salesCount: 'desc' },
            }),
            this.prisma.serviceItem.count({ where }),
        ]);

        return {
            services,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getServiceDetail(id: number) {
        const service = await this.prisma.serviceItem.findUnique({
            where: { id },
            include: {
                category: true,
                merchant: {
                    include: {
                        city: true,
                    },
                },
                reviews: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                nickname: true,
                                avatar: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                },
            },
        });

        if (service) {
            // 增加浏览量
            await this.prisma.serviceItem.update({
                where: { id },
                data: { viewCount: { increment: 1 } },
            });
        }

        return service;
    }
}
