import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  KLASIFIKASI_SURAT,
  PIMPINAN_TARGET,
  SURAT_PRIORITAS,
  SURAT_STATUS,
  type KlasifikasiSurat,
  type PimpinanTarget,
  type SuratPrioritas,
  type SuratStatus,
} from '@sbk/shared-types';

export class CreateSuratDto {
  @ApiProperty() @IsString() nomorSurat!: string;
  @ApiProperty() @IsDateString() tanggalSurat!: string;
  @ApiProperty() @IsString() pengirim!: string;
  @ApiProperty() @IsString() perihal!: string;
  @ApiProperty({ enum: KLASIFIKASI_SURAT })
  @IsEnum(KLASIFIKASI_SURAT)
  klasifikasi!: KlasifikasiSurat;
  @ApiProperty({ enum: SURAT_PRIORITAS })
  @IsEnum(SURAT_PRIORITAS)
  prioritas!: SuratPrioritas;
  @ApiProperty({ enum: PIMPINAN_TARGET })
  @IsEnum(PIMPINAN_TARGET)
  pimpinanTarget!: PimpinanTarget;
  @ApiPropertyOptional() @IsOptional() @IsString() ringkasan?: string;
}

export class UpdateSuratDto {
  @ApiPropertyOptional() @IsOptional() @IsString() pengirim?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() perihal?: string;
  @ApiPropertyOptional({ enum: KLASIFIKASI_SURAT })
  @IsOptional()
  @IsEnum(KLASIFIKASI_SURAT)
  klasifikasi?: KlasifikasiSurat;
  @ApiPropertyOptional({ enum: SURAT_PRIORITAS })
  @IsOptional()
  @IsEnum(SURAT_PRIORITAS)
  prioritas?: SuratPrioritas;
  @ApiPropertyOptional() @IsOptional() @IsString() ringkasan?: string;
}

export class TransitionSuratDto {
  @ApiProperty({ enum: SURAT_STATUS })
  @IsEnum(SURAT_STATUS)
  to!: SuratStatus;

  @ApiPropertyOptional() @IsOptional() @IsString() catatan?: string;
}

export class ListSuratQuery {
  @ApiPropertyOptional({ enum: SURAT_STATUS })
  @IsOptional()
  @IsEnum(SURAT_STATUS)
  status?: SuratStatus;

  @ApiPropertyOptional({ enum: PIMPINAN_TARGET })
  @IsOptional()
  @IsEnum(PIMPINAN_TARGET)
  pimpinanTarget?: PimpinanTarget;

  @ApiPropertyOptional({ enum: SURAT_PRIORITAS })
  @IsOptional()
  @IsEnum(SURAT_PRIORITAS)
  prioritas?: SuratPrioritas;

  @ApiPropertyOptional() @IsOptional() @IsString() q?: string;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  pageSize?: number;
}
