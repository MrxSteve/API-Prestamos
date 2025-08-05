import { Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { InjectRedis } from '@nestjs-modules/ioredis';

@Injectable()
export class RefreshTokenService {
    private readonly prefix = 'refresh_token';

    constructor(@InjectRedis() private readonly redis: Redis) {}

    async store(userId: string, sessionId: string, token: string, ttlSeconds = 60 * 60 * 24 * 7) {
        const key = `${this.prefix}:${userId}:${sessionId}`;
        await this.redis.set(key, token, 'EX', ttlSeconds);
    }

    async find(userId: string, sessionId: string): Promise<string | null> {
        return await this.redis.get(`${this.prefix}:${userId}:${sessionId}`);
    }

    async remove(userId: string, sessionId: string): Promise<void> {
        await this.redis.del(`${this.prefix}:${userId}:${sessionId}`);
    }
}
