import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class UnifiedAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.get<string[]>('roles', context.getHandler());

    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token is missing');
    }

    const decoded: any = this.jwtService.decode(token);

    try {
      const secret =
        decoded.role === 'staff' || decoded.role === 'admin'
          ? process.env.STAFF_JWT_SECRET
          : process.env.USER_JWT_SECRET;
      const payload = await this.jwtService.verifyAsync(token, { secret });

      request.user = payload;

      const hasRole = roles.includes(payload.role);

      if (!hasRole) {
        throw new ForbiddenException(
          'You do not have permission to access this resource',
        );
      }
    } catch (error) {
      console.error('Error en la verificación del token:', error.message);
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
