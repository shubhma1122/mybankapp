import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.role) {
      throw new ForbiddenException('User role not found');
    }
    console.log('user', user);

    const method = request.method;
    const url = request.url;

    if (method === 'POST' && url.includes('/rule_configuration/addrule') && user.role !== 'admin') {
      throw new ForbiddenException('Only admins can add rules');
    }

    if (
      method === 'PATCH' &&
      url.includes('/updaterules/rule_configuration') &&
      user.role !== 'admin'
    ) {
      throw new ForbiddenException('Only admins can update rules');
    }

    if (
      method === 'DELETE' &&
      url.includes('/rule_configuration/ruleid') &&
      user.role !== 'admin'
    ) {
      throw new ForbiddenException('Only admins can delete rules');
    }

    return true;
  }
}
