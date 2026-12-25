import { Injectable } from "@nestjs/common";
import { AuthRepository } from "../auth.respository.js";
import { CreateUserDto } from "../dto/createUser.dto.js";

export interface CreateUserMethod {
    execute(data: any): Promise<any>;
}

@Injectable()
export class CreateUserService implements CreateUserMethod {
    constructor(private readonly authRepository: AuthRepository) {}

    async execute(data: any): Promise<any> {
        const newUser = await this.authRepository.insertUser(data);
        return newUser;
    }

}