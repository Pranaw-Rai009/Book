import { BadRequestException, ConflictException, Injectable } from "@nestjs/common";
import { AuthRepository, NewUser,  } from "../auth.respository.js";
import { hashPassword } from '../../common/utils/passwordHash.util.js';

export interface CreateUserMethod {
    execute(data: NewUser): Promise<unknown>;
}

@Injectable()
export class CreateUserService implements CreateUserMethod {
    constructor(private readonly authRepository: AuthRepository) {}

    async execute(data: NewUser): Promise<unknown> {
        const {password} = data;
        if(typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
            throw new BadRequestException("Password must be greater than 8 character and less than 72 character!");
        }
        const exist  = await this.authRepository.existByEmail(data.email);
        if(exist) {
            throw new ConflictException("User with this email already exist!");
        }
        const hashedPassword = await hashPassword(data.password);
        data.password = hashedPassword;
        let newUser;
        try {
            newUser = await this.authRepository.insertUser(data);
        } catch(error: any) {
            if(error.code === '23505') {
               if(error.constraint === 'users_number_unique') {
                throw new ConflictException("User with this number already exist!");
               }
            }
            throw error;
        }
        return newUser;
    }

}