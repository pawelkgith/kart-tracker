import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QuerySessionsDto {
  @ApiPropertyOptional({ default: 20, minimum: 1, maximum: 100 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @ApiPropertyOptional({ default: 0, minimum: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  offset?: number = 0;

  @ApiPropertyOptional({
    enum: ['bestLapMs', 'sessionDate', 'createdAt', 'id'],
    default: 'bestLapMs',
  })
  @IsOptional()
  @IsIn(['bestLapMs', 'sessionDate', 'createdAt', 'id', 'driverId', 'trackId', "title"])
  sortBy?: 'bestLapMs' | 'sessionDate' | 'createdAt' | 'id'  | "driverId" | "trackId" | "title" = 'bestLapMs'

  @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'ASC' })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'ASC';
}
