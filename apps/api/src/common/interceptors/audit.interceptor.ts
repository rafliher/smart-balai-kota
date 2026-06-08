import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service';
import type { SessionUser } from '@sbk/shared-types';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private readonly prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest();
    const method: string = req.method;
    if (!MUTATING_METHODS.has(method)) return next.handle();

    const route: string = (req.route?.path as string) ?? req.url;
    const actor: SessionUser | undefined = req.user;

    return next.handle().pipe(
      tap((result) => {
        // Fire-and-forget audit write. Never block the response on logging.
        this.prisma.auditLog
          .create({
            data: {
              actorId: actor?.id ?? null,
              action: `${method} ${route}`,
              entityType: route.split('/')[2] ?? 'unknown',
              entityId: (result && typeof result === 'object' && 'id' in result
                ? String((result as { id: unknown }).id)
                : null) as string | null,
              after: safeJson(result),
              ip: (req.ip ?? null) as string | null,
              userAgent: (req.headers['user-agent'] ?? null) as string | null,
            },
          })
          .catch(() => undefined);
      }),
    );
  }
}

function safeJson(v: unknown): any {
  try {
    return JSON.parse(JSON.stringify(v));
  } catch {
    return null;
  }
}
