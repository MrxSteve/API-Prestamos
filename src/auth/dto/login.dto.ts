import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'admin@mail.com o admin' })
    @IsString({ message: 'El nombre de usuario o correo electrónico debe ser una cadena de texto' })
    usernameOrEmail: string;

    @ApiProperty({ example: 'pass' })
    @IsString({ message: 'La contraseña debe ser una cadena de texto' })
    password: string;
}
