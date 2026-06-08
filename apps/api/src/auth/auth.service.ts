import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import type { SessionUser, RoleKey } from '@sbk/shared-types';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
      },
    });
    if (!user || !user.isActive) throw new UnauthorizedException('Invalid credentials');
    const ok = await argon2.verify(user.passwordHash, password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const roles = user.roles.map((r) => r.role.key as RoleKey);
    const permissions = Array.from(
      new Set(user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.key))),
    );

    const session: SessionUser = {
      id: user.id,
      nama: user.nama,
      email: user.email,
      roles,
      permissions,
    };

    return {
      user: session,
      accessToken: await this.signAccess(session),
      refreshToken: await this.signRefresh(session),
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwt.verifyAsync<SessionUser>(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      const session: SessionUser = {
        id: payload.id,
        nama: payload.nama,
        email: payload.email,
        roles: payload.roles,
        permissions: payload.permissions,
      };
      return {
        accessToken: await this.signAccess(session),
        refreshToken: await this.signRefresh(session),
      };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private signAccess(s: SessionUser) {
    return this.jwt.signAsync(s, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: process.env.JWT_ACCESS_TTL ?? '15m',
    });
  }

  private signRefresh(s: SessionUser) {
    return this.jwt.signAsync(s, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: process.env.JWT_REFRESH_TTL ?? '7d',
    });
  }
}
