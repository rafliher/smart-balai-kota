import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AGENDA_STATUS,
  PIMPINAN_TARGET,
  REMINDER_CHANNEL,
  type AgendaStatus,
  type PimpinanTarget,
  type ReminderChannel,
} from '@sbk/shared-types';

export class CreateAgendaDto {
  @ApiProperty({ enum: PIMPINAN_TARGET })
  @IsEnum(PIMPINAN_TARGET)
  pimpinan!: PimpinanTarget;

  @ApiProperty() @IsString() judul!: string;
  @ApiProperty() @IsString() lokasi!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() deskripsi?: string;
  @ApiProperty() @IsDateString() waktuMulai!: string;
  @ApiProperty() @IsDateString() waktuSelesai!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() picUserId?: string;
  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  pesertaUserIds?: string[];
}

export class UpdateAgendaStatusDto {
  @ApiProperty({ enum: AGENDA_STATUS })
  @IsEnum(AGENDA_STATUS)
  status!: AgendaStatus;
}

export class AddReminderDto {
  @ApiProperty({ description: 'Minutes before waktuMulai' })
  @IsInt()
  offsetMinutes!: number;

  @ApiProperty({ enum: REMINDER_CHANNEL })
  @IsEnum(REMINDER_CHANNEL)
  channel!: ReminderChannel;
}
