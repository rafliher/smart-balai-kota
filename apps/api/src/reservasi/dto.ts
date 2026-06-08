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
  FASILITAS_KEYS,
  RESERVASI_STATUS,
  type FasilitasKey,
  type ReservasiStatus,
} from '@sbk/shared-types';

export class CreateRuanganDto {
  @ApiProperty() @IsString() nama!: string;
  @ApiProperty() @IsString() lokasi!: string;
  @ApiProperty() @IsInt() @Min(1) kapasitas!: number;
  @ApiPropertyOptional() @IsOptional() @IsString() deskripsi?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() fotoMinioKey?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() penanggungJawabId?: string;
  @ApiPropertyOptional({ isArray: true, enum: FASILITAS_KEYS })
  @IsOptional()
  @IsArray()
  @IsEnum(FASILITAS_KEYS, { each: true })
  fasilitas?: FasilitasKey[];
}

export class UpdateRuanganDto {
  @ApiPropertyOptional() @IsOptional() @IsString() nama?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() lokasi?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) kapasitas?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() deskripsi?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() fotoMinioKey?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() penanggungJawabId?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isActive?: boolean;
  @ApiPropertyOptional({ isArray: true, enum: FASILITAS_KEYS })
  @IsOptional()
  @IsArray()
  @IsEnum(FASILITAS_KEYS, { each: true })
  fasilitas?: FasilitasKey[];
}

export class CreateReservasiDto {
  @ApiProperty() @IsString() ruanganId!: string;
  @ApiProperty() @IsString() instansi!: string;
  @ApiProperty() @IsString() agenda!: string;
  @ApiProperty({ description: 'ISO date (yyyy-mm-dd)' })
  @IsDateString()
  tanggal!: string;
  @ApiProperty({ description: 'ISO datetime' }) @IsDateString() jamMulai!: string;
  @ApiProperty({ description: 'ISO datetime' }) @IsDateString() jamSelesai!: string;
  @ApiProperty() @IsInt() @Min(1) jumlahPeserta!: number;
}

export class DecideReservasiDto {
  @ApiProperty({ enum: RESERVASI_STATUS })
  @IsEnum(['DISETUJUI', 'DITOLAK'] as const)
  status!: Extract<ReservasiStatus, 'DISETUJUI' | 'DITOLAK'>;

  @ApiPropertyOptional() @IsOptional() @IsString() alasanTolak?: string;
}
