import { Role } from '../roles/role.entity';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';
import ormconfig from '../config/ormconfig'

dotenv.config();

const hasPass = process.env.SEED_USER_PASSWORD || 'byCrypt123';

const seed = async () => {
    const dataSource = await ormconfig.initialize();

    const roleRepo = dataSource.getRepository(Role);
    const userRepo = dataSource.getRepository(User);

    // Seed role
    const adminRole = await roleRepo.findOneBy({ name: 'ADMIN' });
    if (!adminRole) {
        const role = roleRepo.create({ name: 'ADMIN' });
        await roleRepo.save(role);
        console.log('✅ Rol ADMIN creado');
    }

    // Seed user
    const adminUser = await userRepo.findOneBy({ username: 'admin' });
    if (!adminUser) {
        const hashedPassword = await bcrypt.hash(hasPass, 10);
        const user = userRepo.create({
        username: 'MrSysAdmin',
        email: 'admin@mail.com',
        password: hashedPassword,
        isActive: true,
        roles: [await roleRepo.findOneByOrFail({ name: 'ADMIN' })],
        });
        await userRepo.save(user);
        console.log('✅ Usuario admin creado');
    }

    await dataSource.destroy();
};

seed()
    .then(() => {
        console.log('Seed completado!');
    })
    .catch((err) => {
        console.error('Error al ejecutar el seeder:', err);
    });
