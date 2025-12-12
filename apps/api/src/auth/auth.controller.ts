import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { RegisterDto, LoginDto, VerifyPhoneDto, RefreshTokenDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        const user = await this.authService.register(
            registerDto.phone,
            registerDto.password,
            registerDto.inviteCode,
        );
        return {
            message: '注册成功',
            data: user,
        };
    }

    @UseGuards(LocalAuthGuard)
    @Post('login')
    async login(@Request() req, @Body() loginDto: LoginDto) {
        const result = await this.authService.login(req.user);
        return {
            message: '登录成功',
            data: result,
        };
    }

    @Post('refresh')
    async refresh(@Body() refreshTokenDto: RefreshTokenDto) {
        const result = await this.authService.refreshToken(refreshTokenDto.refreshToken);
        return {
            message: '刷新成功',
            data: result,
        };
    }

    @Post('verify-phone')
    async verifyPhone(@Body() verifyPhoneDto: VerifyPhoneDto) {
        const isValid = await this.authService.verifyPhone(
            verifyPhoneDto.phone,
            verifyPhoneDto.code,
        );
        return {
            message: isValid ? '验证成功' : '验证失败',
            data: { valid: isValid },
        };
    }
}
