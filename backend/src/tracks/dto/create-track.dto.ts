import { IsInt, IsString, MaxLength, Min, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateTrackDto {
    @ApiProperty({ example: 'Reskart' })
    @IsString()
    @MinLength(2)
    @MaxLength(150)
    name: string;

    @ApiProperty({ example: 'Rzeszów' })
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    city: string;

    @ApiProperty({ example: 450 })
    @IsInt()
    @Min(50)
    lengthMeters: number;
}   
