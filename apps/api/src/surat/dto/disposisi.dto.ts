import { IsArray, IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DISPOSISI_STATUS, type DisposisiStatus } from '@sbk/shared-types';

export class CreateDisposisiDto {
  @ApiProperty() @IsString() suratId!: string;
  @ApiProperty({ description: 'List of recipient user IDs (multi-tujuan)' })
  @IsArray()
  @IsString({ each: true })
  kepadaUserIds!: string[];

  @ApiProperty() @IsString() catatan!: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() deadline?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() parentDisposisiId?: string;
}

export class UpdateDisposisiStatusDto {
  @ApiProperty({ enum: DISPOSISI_STATUS })
  @IsEnum(DISPOSISI_STATUS)
  status!: DisposisiStatus;

  @ApiPropertyOptional() @IsOptional() @IsString() catatan?: string;
}
