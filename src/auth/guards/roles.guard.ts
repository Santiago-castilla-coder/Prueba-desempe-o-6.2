import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, RoleType } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from decorator
    const requiredRoles = this.reflector.get<RoleType[]>(
      ROLES_KEY,
      context.getHandler(),
    );

    // If no roles are required → allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Extract authenticated user from request (set by JwtAuthGuard)
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // User not authenticated
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    // User exists but has no role
    if (!user.role) {
      throw new ForbiddenException('User role is missing in token');
    }

    // User is authenticated → check role authorization
    const allowed = requiredRoles.includes(user.role);

    if (!allowed) {
      throw new ForbiddenException(
        'You do not have permission for this action',
      );
    }

    return true;
  }
}
