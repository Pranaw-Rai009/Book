import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = 'roles';
export function Roles(...list: string[]) {
    return SetMetadata(ROLES_KEY, list)
}