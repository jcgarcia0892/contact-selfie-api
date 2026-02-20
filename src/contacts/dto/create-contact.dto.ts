import { IsEmail, IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateContactDto {
    @IsNotEmpty({ message: 'Name should not be empty' })
    @IsString()
    name: string;

    @IsNotEmpty({ message: 'Email should not be empty' })
    @IsEmail({}, { message: 'Must be a valid email address' })
    email: string;

    @IsOptional()
    @IsString()
    photoLink?: string;
}
