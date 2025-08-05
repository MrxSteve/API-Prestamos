import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { RefreshTokenService } from './refresh-token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly refreshTokenService: RefreshTokenService,
  ) {}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.usersService.findByUsernameOrEmail(dto.usernameOrEmail);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Usuario no encontrado o inactivo');
    }

    const passwordValid = await bcrypt.compare(dto.password, user.password);
    if (!passwordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const sessionId = uuidv4(); // ID único por dispositivo o sesión
    const refreshToken = uuidv4(); // Token único por sesión

    const payload = {
      sub: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.name),
      sessionId,
    };

    const accessToken = this.jwtService.sign(payload);

    // Guardar el refresh token en Redis por 7 días
    await this.refreshTokenService.store(user.id, sessionId, refreshToken, 60 * 60 * 24 * 7);

    return {
      accessToken,
      refreshToken,
      sessionId,
    };
  }

  async refresh(userId: string, sessionId: string, providedRefreshToken: string): Promise<AuthResponseDto> {
    const storedToken = await this.refreshTokenService.find(userId, sessionId);
    if (!storedToken || storedToken !== providedRefreshToken) {
      throw new UnauthorizedException('Refresh token inválido o expirado');
    }

    const user = await this.usersService.findByIdWithRoles(userId);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Usuario no válido o inactivo');
    }

    const newAccessToken = this.jwtService.sign({
      sub: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.name),
      sessionId,
    });

    const newRefreshToken = uuidv4();

    await this.refreshTokenService.store(userId, sessionId, newRefreshToken, 60 * 60 * 24 * 7);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      sessionId,
    };
  }

  async logout(userId: string, sessionId: string): Promise<void> {
    await this.refreshTokenService.remove(userId, sessionId);
  }
}