import { Injectable } from "@nestjs/common";
import { AuthRepository, NewUser } from "../auth.respository.js";
import { hashPassword } from '../../common/utils/passwordHash.util.js'


export interface CreateUserMethod {
    execute(data: NewUser): Promise<unknown>;
}

@Injectable()
export class CreateUserService implements CreateUserMethod {
    constructor(private readonly authRepository: AuthRepository) {}

    async execute(data: NewUser): Promise<unknown> {
        const hashedPassword = await hashPassword(data.password);
        data.password = hashedPassword;
        const newUser = await this.authRepository.insertUser(data);
        return newUser;
    }

}