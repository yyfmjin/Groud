import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private usersService: UsersService,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    // 验证用户
    async validateUser(phone: string, password: string): Promise<any> {
        const user = await this.prisma.user.findUnique({
            where: { phone },
        });

        if (!user) {
            throw new UnauthorizedException('用户不存在');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('密码错误');
        }

        if (!user.isActive) {
            throw new UnauthorizedException('用户已被禁用');
        }

        const { password: _, ...result } = user;
        return result;
    }

    // 用户注册
    async register(phone: string, password: string, inviteCode?: string) {
        // 检查手机号是否已存在
        const existingUser = await this.prisma.user.findUnique({
            where: { phone },
        });

        if (existingUser) {
            throw new UnauthorizedException('手机号已注册');
        }

        // 生成用户邀请码
        const userInviteCode = this.generateInviteCode();

        // 查找邀请人
        let inviterId = null;
        if (inviteCode) {
            const inviter = await this.prisma.user.findUnique({
                where: { inviteCode },
            });
            if (inviter) {
                inviterId = inviter.id;
            }
        }

        // 创建用户
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.create({
            data: {
                phone,
                password: hashedPassword,
                inviteCode: userInviteCode,
                invitedBy: inviterId,
            },
        });

        // 如果有邀请人，奖励邀请人积分
        if (inviterId) {
            await this.prisma.user.update({
                where: { id: inviterId },
                data: {
                    points: { increment: 100 },
                },
            });

            // 创建分享记录
            await this.prisma.shareRecord.create({
                data: {
                    userId: inviterId,
                    shareType: 'invite',
                    targetId: user.id,
                    shareCode: inviteCode,
                    convertCount: 1,
                    rewardPoints: 100,
                },
            });
        }

        const { password: _, ...result } = user;
        return result;
    }

    // 登录
    async login(user: any) {
        const payload = { sub: user.id, phone: user.phone, role: user.role };

        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get('REFRESH_TOKEN_SECRET'),
            expiresIn: this.configService.get('REFRESH_TOKEN_EXPIRES_IN') || '7d',
        });

        // 更新最后登录时间
        await this.prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
        });

        return {
            accessToken,
            refreshToken,
            user,
        };
    }

    // 刷新token
    async refreshToken(refreshToken: string) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('REFRESH_TOKEN_SECRET'),
            });

            const user = await this.prisma.user.findUnique({
                where: { id: payload.sub },
            });

            if (!user || !user.isActive) {
                throw new UnauthorizedException('无效的刷新令牌');
            }

            const { password: _, ...userWithoutPassword } = user;
            return this.login(userWithoutPassword);
        } catch (error) {
            throw new UnauthorizedException('无效的刷新令牌');
        }
    }

    // 生成随机邀请码
    private generateInviteCode(): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    // 验证手机号（模拟）
    async verifyPhone(phone: string, code: string): Promise<boolean> {
        // TODO: 实现真实的短信验证逻辑
        // 这里简化处理，验证码为 '123456' 即可通过
        return code === '123456';
    }
}
