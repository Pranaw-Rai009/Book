import { Injectable } from "@nestjs/common";
import { UserRepository } from "../user.repository.js";
import { CreateUserDto } from "../dto/creatUser.dto.js";

interface CreateUser {
    execute(data: CreateUserDto): Promise<unknown>;
}

@Injectable()
export class CreateUserService implements CreateUser {
    constructor(private readonly userRepository: UserRepository) {}


    async execute(data: CreateUserDto): Promise<unknown> {
        const newUser = await this.userRepository.insertUser(data);
        return newUser;
    }
}