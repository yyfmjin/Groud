import { IsString, IsOptional, IsEmail } from 'class-validator';

export class UpdateProfileDto {
    @IsString()
    @IsOptional()
    nickname?: string;

    @IsString()
    @IsOptional()
    avatar?: string;

    @IsEmail()
    @IsOptional()
    email?: string;
}
