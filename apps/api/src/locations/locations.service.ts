import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationsService {
    constructor(private prisma: PrismaService) { }

    async getNearbyLocations(latitude: number, longitude: number, radius: number = 5, type?: string) {
        // 简化的距离计算（实际应使用地理空间查询）
        // 这里使用经纬度范围作为近似
        const latRange = radius / 111; // 大约每纬度111km
        const lonRange = radius / (111 * Math.cos(latitude * Math.PI / 180));

        const where: any = {
            latitude: {
                gte: latitude - latRange,
                lte: latitude + latRange,
            },
            longitude: {
                gte: longitude - lonRange,
                lte: longitude + lonRange,
            },
        };

        if (type) {
            where.type = type;
        }

        return this.prisma.location.findMany({
            where,
            include: {
                city: true,
            },
            take: 50,
        });
    }

    async getLocationsByCity(cityId: number, type?: string) {
        const where: any = { cityId };
        if (type) {
            where.type = type;
        }

        return this.prisma.location.findMany({
            where,
            orderBy: {
                viewCount: 'desc',
            },
        });
    }

    async getLocationDetail(id: number) {
        const location = await this.prisma.location.findUnique({
            where: { id },
            include: {
                city: true,
            },
        });

        if (location) {
            await this.prisma.location.update({
                where: { id },
                data: { viewCount: { increment: 1 } },
            });
        }

        return location;
    }
}
