import { IsInt, IsString, IsOptional, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateOrderDto {
    @IsInt()
    @IsNotEmpty({ message: '服务ID不能为空' })
    serviceId: number;

    @IsInt()
    @IsOptional()
    quantity?: number = 1;

    @IsString()
    @IsNotEmpty({ message: '联系人姓名不能为空' })
    contactName: string;

    @IsString()
    @IsNotEmpty({ message: '联系电话不能为空' })
    contactPhone: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsDateString()
    @IsOptional()
    appointmentTime?: string;

    @IsString()
    @IsOptional()
    remark?: string;
}
