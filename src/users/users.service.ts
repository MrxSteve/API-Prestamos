import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
    ) {}

    async findByUsernameOrEmail(usernameOrEmail: string): Promise<User | null> {
        return this.userRepo.findOne({
        where: [
            { username: usernameOrEmail },
            { email: usernameOrEmail },
        ],
        relations: ['roles'],
        });
    }

    async findByIdWithRoles(id: string) {
        const user = await this.userRepo.findOne({
            where: { id },
            relations: ['roles'],
        });
        if (!user) return null;
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

}
