import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "../decorators/roles.decorator.js";
import type { AuthenticatedRequest } from "./auth.guard.js";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor (private readonly reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const roles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler());
        if(!roles) return true;

        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        return roles.includes(request.user.role);
    }
}

