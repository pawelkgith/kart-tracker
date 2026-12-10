import { IsIn, IsInt, IsOptional, Max, Min } from "class-validator";
import { Type } from 'class-transformer';

export class QueryDriversDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number = 0;

  @IsOptional()
  @IsIn(['id', 'nickname', 'email', 'createdAt'])
  sortBy?: 'id' | 'nickname' | 'email' | 'createdAt' = 'id';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'ASC';
}