import { Global, Module } from '@nestjs/common';
import { GoogleCalendarService } from './google-calendar.service';
import { OutlookCalendarService } from './outlook-calendar.service';
import { WhatsappService } from './whatsapp.service';
import { MailerService } from './mailer.service';

@Global()
@Module({
  providers: [GoogleCalendarService, OutlookCalendarService, WhatsappService, MailerService],
  exports: [GoogleCalendarService, OutlookCalendarService, WhatsappService, MailerService],
})
export class IntegrationsModule {}
