import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  CHECKLIST_FASE,
  JENIS_VVIP,
  KEGIATAN_STATUS,
  TIM_PROTOKOL_TIPE,
  type ChecklistFase,
  type JenisVVIP,
  type KegiatanStatus,
  type TimProtokolTipe,
} from '@sbk/shared-types';

export class CreateKegiatanDto {
  @ApiProperty() @IsString() nomorKegiatan!: string;
  @ApiProperty() @IsString() nama!: string;
  @ApiProperty({ enum: JENIS_VVIP }) @IsEnum(JENIS_VVIP) jenisVVIP!: JenisVVIP;
  @ApiProperty() @IsString() lokasi!: string;
  @ApiProperty() @IsDateString() tanggal!: string;
  @ApiProperty() @IsDateString() waktuMulai!: string;
  @ApiProperty() @IsDateString() waktuSelesai!: string;
  @ApiProperty() @IsString() penyelenggara!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() picUserId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() catatan?: string;
}

export class UpdateKegiatanStatusDto {
  @ApiProperty({ enum: KEGIATAN_STATUS })
  @IsEnum(KEGIATAN_STATUS)
  status!: KegiatanStatus;
}

export class SetTimDto {
  @ApiProperty({ enum: TIM_PROTOKOL_TIPE })
  @IsEnum(TIM_PROTOKOL_TIPE)
  tipe!: TimProtokolTipe;

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  userIds!: string[];

  @ApiPropertyOptional() @IsOptional() @IsString() picCatatan?: string;
}

export class CreateChecklistDto {
  @ApiProperty({ enum: CHECKLIST_FASE }) @IsEnum(CHECKLIST_FASE) fase!: ChecklistFase;
  @ApiProperty() @IsString() label!: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(0) urutan?: number;
}

export class UpdateChecklistDto {
  @ApiProperty() @IsBoolean() isDone!: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() catatan?: string;
}
