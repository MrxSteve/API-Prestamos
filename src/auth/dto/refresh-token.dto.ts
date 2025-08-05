import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class RefreshTokenDto {
    @IsUUID()
    @ApiProperty({ example: 'f8500771-6210-4b80-bc8b-62223c8dfd1a' })
    userId: string;

    @IsUUID()
    @ApiProperty({ example: 'c8824fe6-3e7e-4297-865b-ecb85c2626ee' })
    sessionId: string;

    @IsUUID()
    @ApiProperty({ example: 'cdd7b0d7-cff3-4f45-bf0d-3a5f07c6ebfa' })
    refreshToken: string;
}
