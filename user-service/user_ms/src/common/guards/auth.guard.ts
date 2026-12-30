import { BadRequestException, CanActivate, ExecutionContext, flatten, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import jwt, { Jwt, JwtPayload } from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { StringValue } from 'ms';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}


export interface AuthenticatedRequest extends Request {
  user: AuthUser;
}

const config = new ConfigService();
@Injectable()
export class AuthGuard implements CanActivate{
  canActivate(context: ExecutionContext): boolean {
    const request: AuthenticatedRequest = context.switchToHttp().getRequest();
    const accessToken = this.extractToken(request.headers.authorization);
    const payload = this.verifyToken(accessToken);
    request.user = payload;
    return true;
  }

  private extractToken(authHead: string | undefined): string {
    if(!authHead) throw new BadRequestException("Access Token is missing");
    const [type, token] = authHead.split(" ");
    if(type !== 'Bearer' || !token) {
      throw new UnauthorizedException("Invalid Authorization Header!");
    }
    return token;
  }

  private verifyToken(token: string): AuthUser {
    if (!token) throw new UnauthorizedException("Access Token is missing");

    try {
      return jwt.verify(token, config.getOrThrow<StringValue>("ACCESS_TOKEN_SECRET")) as AuthUser;
    } catch(err) {
      console.log(err);
      throw new UnauthorizedException("Access Denied | NOT AUTHORIZED!");
    }
}
}