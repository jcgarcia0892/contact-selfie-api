import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { AwsModule } from '../aws/aws.module';

@Module({
    imports: [AwsModule],
    controllers: [ContactsController],
    providers: [ContactsService],
})
export class ContactsModule { }
