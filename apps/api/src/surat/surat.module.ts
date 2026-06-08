import { Module } from '@nestjs/common';
import { SuratController } from './surat.controller';
import { SuratService } from './surat.service';
import { DisposisiController } from './disposisi.controller';
import { DisposisiService } from './disposisi.service';

@Module({
  controllers: [SuratController, DisposisiController],
  providers: [SuratService, DisposisiService],
  exports: [SuratService],
})
export class SuratModule {}
