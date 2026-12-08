import { IsDateString, isInt, IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateSessionDto {
    @ApiProperty({ example: 'Practice - dry track' })
    @IsString()
    @MinLength(3)
    @MaxLength(150)
    title: string;

    @ApiPropertyOptional({ example: 'Braking practice' })
    @IsOptional()
    @IsString()
    notes?: string;

    @ApiProperty({ example: 42350, description: 'Best lap time ms' })
    @IsInt()
    @Min(5000)
    bestLapMs: number;

    @ApiProperty({ example: '2026-12-08T18:00:00.000Z' })
    @IsDateString()
    sessionDate: string;

    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    driverId: number;

    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    trackId: number;
}
