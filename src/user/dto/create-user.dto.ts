import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "Arthur"})
    name: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "12345678"})
    password: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "exemplo@gmail.com"})
    email: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: "uuid-do-profile"})
    profileId: string
}
