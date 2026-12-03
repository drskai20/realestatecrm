import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export type UserRole =
  | 'super-admin'
  | 'broker'
  | 'agent'
  | 'owner'
  | 'buyer'
  | 'field-staff';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<UserRole[]>(
      'roles',
      context.getHandler(),
    );
    if (!roles) {
      return true;
    }

    const user = context.switchToHttp().getRequest().user;
    if (!user || !roles.includes(user.role as UserRole)) {
      throw new ForbiddenException('Insufficient permissions');
    }
    return true;
  }
}