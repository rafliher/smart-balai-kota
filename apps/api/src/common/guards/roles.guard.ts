import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { RoleKey, SessionUser } from '@sbk/shared-types';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<RoleKey[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const req = context.switchToHttp().getRequest();
    const user = req.user as SessionUser | undefined;
    if (!user) throw new ForbiddenException('No session');
    const ok = user.roles.some((r) => required.includes(r));
    if (!ok) throw new ForbiddenException(`Requires role: ${required.join(' | ')}`);
    return true;
  }
}
