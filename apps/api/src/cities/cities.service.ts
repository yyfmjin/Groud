import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CitiesService {
    constructor(private prisma: PrismaService) { }

    async getAllCities() {
        return this.prisma.city.findMany({
            orderBy: [
                { isHot: 'desc' },
                { sortOrder: 'asc' },
            ],
            include: {
                profile: true,
            },
        });
    }

    async getHotCities() {
        return this.prisma.city.findMany({
            where: { isHot: true },
            orderBy: { sortOrder: 'asc' },
        });
    }

    async getCityById(id: number) {
        return this.prisma.city.findUnique({
            where: { id },
            include: {
                profile: true,
                districts: {
                    include: {
                        townships: {
                            include: {
                                villages: true,
                            },
                        },
                    },
                },
            },
        });
    }

    async getCityProfile(cityId: number) {
        return this.prisma.cityProfile.findUnique({
            where: { cityId },
            include: {
                city: true,
            },
        });
    }

    async getCityEvents(cityId: number) {
        const now = new Date();
        return this.prisma.eventFair.findMany({
            where: {
                cityId,
                isActive: true,
                endDate: {
                    gte: now,
                },
            },
            orderBy: {
                startDate: 'asc',
            },
        });
    }
}
