import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContentService {
    constructor(private prisma: PrismaService) { }

    async getContents(filters: any = {}) {
        const { cityId, type, page = 1, limit = 20 } = filters;

        const where: any = { status: 'APPROVED', deletedAt: null };

        if (cityId) {
            where.cityId = parseInt(cityId);
        }

        if (type) {
            where.type = type;
        }

        const [contents, total] = await Promise.all([
            this.prisma.content.findMany({
                where,
                include: {
                    author: {
                        select: { id: true, nickname: true, avatar: true },
                    },
                    city: true,
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: [
                    { isTop: 'desc' },
                    { isHot: 'desc' },
                    { createdAt: 'desc' },
                ],
            }),
            this.prisma.content.count({ where }),
        ]);

        return { contents, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
    }

    async getContentDetail(id: number) {
        const content = await this.prisma.content.findFirst({
            where: { id, status: 'APPROVED', deletedAt: null },
            include: {
                author: { select: { id: true, nickname: true, avatar: true } },
                city: true,
                reviews: {
                    include: { user: { select: { id: true, nickname: true, avatar: true } } },
                    orderBy: { createdAt: 'desc' },
                    take: 20,
                },
            },
        });

        if (content) {
            await this.prisma.content.update({
                where: { id },
                data: { viewCount: { increment: 1 } },
            });
        }

        return content;
    }

    async createContribution(userId: number, data: any) {
        return this.prisma.contribution.create({
            data: {
                userId,
                type: data.type,
                title: data.title,
                description: data.description,
                data: data.contributionData,
                images: data.images,
                status: 'PENDING',
            },
        });
    }
}
