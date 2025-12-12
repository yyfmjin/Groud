import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
    constructor(
        private prisma: PrismaService,
        private usersService: UsersService,
    ) { }

    async createOrder(userId: number, createOrderDto: any) {
        const { serviceId, quantity, contactName, contactPhone, address, appointmentTime, remark } = createOrderDto;

        // 获取服务详情
        const service = await this.prisma.serviceItem.findUnique({
            where: { id: serviceId },
            include: { merchant: true },
        });

        if (!service || !service.isActive) {
            throw new BadRequestException('服务不存在或已下架');
        }

        // 计算价格
        const totalAmount = service.price * quantity;
        const discountAmount = 0; // 这里可以添加优惠券逻辑
        const finalAmount = totalAmount - discountAmount;

        // 生成订单号
        const orderNo = this.generateOrderNo();

        // 创建订单
        const order = await this.prisma.order.create({
            data: {
                orderNo,
                userId,
                merchantId: service.merchantId,
                serviceId,
                quantity,
                totalAmount,
                discountAmount,
                finalAmount,
                contactName,
                contactPhone,
                address,
                appointmentTime: appointmentTime ? new Date(appointmentTime) : null,
                remark,
                status: 'PENDING',
            },
            include: {
                service: true,
                merchant: true,
            },
        });

        // 增加销量
        await this.prisma.serviceItem.update({
            where: { id: serviceId },
            data: { salesCount: { increment: quantity } },
        });

        return order;
    }

    async getOrder(id: number, userId: number) {
        return this.prisma.order.findFirst({
            where: { id, userId },
            include: {
                service: true,
                merchant: true,
                payment: true,
            },
        });
    }

    async cancelOrder(id: number, userId: number) {
        const order = await this.prisma.order.findFirst({
            where: { id, userId },
        });

        if (!order) {
            throw new BadRequestException('订单不存在');
        }

        if (order.status !== 'PENDING' && order.status !== 'CONFIRMED') {
            throw new BadRequestException('订单状态不允许取消');
        }

        return this.prisma.order.update({
            where: { id },
            data: {
                status: 'CANCELLED',
                cancelledAt: new Date(),
            },
        });
    }

    private generateOrderNo(): string {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${timestamp}${random}`;
    }
}
