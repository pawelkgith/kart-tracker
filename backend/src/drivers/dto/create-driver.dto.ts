import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateDriverDto {
    @ApiProperty({ example: 'Paweł' })
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    nickname: string;

    @ApiProperty({ example: 'pawel@example.com' })
    @IsEmail()
    @MaxLength(150)
    email: string;

    @ApiPropertyOptional({ example: "+48 123 456 789"})
    @IsOptional()
    @IsString()
    @MaxLength(40)
    phoneEncrypted?: string;
}
