import { Controller, Get, Post, Body, Param, Query, UseGuards, Request, ParseIntPipe } from '@nestjs/common';
import { ContentService } from './content.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('content')
export class ContentController {
    constructor(private contentService: ContentService) { }

    @Get()
    async getContents(@Query() query: any) {
        const result = await this.contentService.getContents(query);
        return {
            message: '获取成功',
            data: result.contents,
            pagination: result.pagination,
        };
    }

    @Get(':id')
    async getContentDetail(@Param('id', ParseIntPipe) id: number) {
        const content = await this.contentService.getContentDetail(id);
        return {
            message: '获取成功',
            data: content,
        };
    }

    @Post('contributions')
    @UseGuards(JwtAuthGuard)
    async createContribution(@Request() req, @Body() body: any) {
        const contribution = await this.contentService.createContribution(req.user.id, body);
        return {
            message: '提交成功，等待审核',
            data: contribution,
        };
    }
}
