import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class LogoutDto {
    @IsUUID()
    @ApiProperty({ example: 'f8500771-6210-4b80-bc8b-62223c8dfd1a' })
    userId: string;

    @IsUUID()
    @ApiProperty({ example: 'c8824fe6-3e7e-4297-865b-ecb85c2626ee' })
    sessionId: string;
}
