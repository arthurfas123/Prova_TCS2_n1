import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "Arthur"})
    name: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "123"})
    senha: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "exemplo@gmail.com"})
    email: string
}
