import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    UseInterceptors,
    UploadedFile,
    Query,
    BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('contacts')
export class ContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Get('presigned-url')
    async getPresignedUrl(
        @Query('fileName') fileName: string,
        @Query('contentType') contentType: string,
    ) {
        try {
            return await this.contactsService.getPresignedUrlForUpload(fileName, contentType);
        } catch (e: any) {
            throw new BadRequestException(e.message);
        }
    }

    @Post()
    @UseInterceptors(FileInterceptor('selfie'))
    async create(
        @Body() createContactDto: CreateContactDto,
        @UploadedFile() selfie?: Express.Multer.File,
    ) {
        if (selfie) {
            return this.contactsService.uploadSelfieAndCreate(createContactDto, selfie);
        }
        return this.contactsService.create(createContactDto);
    }

    @Get()
    async findAll() {
        return this.contactsService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.contactsService.findOne(id);
    }
}
