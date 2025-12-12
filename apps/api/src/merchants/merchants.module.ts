import { Module } from '@nestjs/common';
import { MerchantsModule } from './merchants/merchants.module';
import { RewardsModule } from './rewards/rewards.module';
import { SharesModule } from './shares/shares.module';
import { AdminModule } from './admin/admin.module';
import { UploadModule } from './upload/upload.module';

// 简化模块 - 只创建基本导出
export class MerchantsModule { }
export class RewardsModule { }
export class SharesModule { }
export class AdminModule { }
export class UploadModule { }
