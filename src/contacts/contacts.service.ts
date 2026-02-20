import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { S3Service } from '../aws/s3.service';

export interface Contact {
    id: string;
    name: string;
    email: string;
    photoLink?: string;
}

@Injectable()
export class ContactsService {
    private contacts: Contact[] = [];

    constructor(private readonly s3Service: S3Service) { }

    async create(createContactDto: CreateContactDto): Promise<Contact> {
        const newContact: Contact = {
            id: Date.now().toString(),
            ...createContactDto,
        };
        this.contacts.push(newContact);
        return newContact;
    }

    async findAll(): Promise<Contact[]> {
        return this.contacts;
    }

    async findOne(id: string): Promise<Contact> {
        const contact = this.contacts.find((c) => c.id === id);
        if (!contact) {
            throw new NotFoundException(`Contact with ID ${id} not found`);
        }
        return contact;
    }

    async uploadSelfieAndCreate(createContactDto: CreateContactDto, file: Express.Multer.File): Promise<Contact> {
        const photoLink = await this.s3Service.uploadFile(file);
        createContactDto.photoLink = photoLink;
        return this.create(createContactDto);
    }

    async getPresignedUrlForUpload(fileName: string, contentType: string) {
        if (!fileName || !contentType) {
            throw new Error('fileName and contentType are required');
        }
        return this.s3Service.generatePresignedUrl(fileName, contentType);
    }
}
