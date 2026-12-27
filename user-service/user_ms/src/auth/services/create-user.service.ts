import { BadRequestException, ConflictException, Injectable } from "@nestjs/common";
// import { AuthRepository, NewUser,  } from "../auth.respository.js";
import { UserRepository, NewUser } from "../../user/user.repository.js";
import { hashPassword } from '../../common/utils/passwordHash.util.js';

export interface CreateUserMethod {
    execute(data: NewUser): Promise<unknown>;
}

export interface CreateUserResponse {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    number: string;
    role: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

@Injectable()
export class CreateUserService implements CreateUserMethod {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(data: NewUser): Promise<CreateUserResponse> {
        const {password} = data;
        if(typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
            throw new BadRequestException("Password must be greater than 8 character and must not exceede 72 character!");
        }
        const exist  = await this.userRepository.existByEmail(data.email);
        if(exist) {
            throw new ConflictException("User with this email already exist!");
        }
        
        const hashedPassword = await hashPassword(data.password);
        const userData = {
            ...data,
            password: hashedPassword
        }

        let newUser;
        try {
            newUser = await this.userRepository.insertUser(userData);
        } catch(error: any) {
            if(error.code === '23505') {
               if(error.constraint === 'users_email_key') {
                throw new ConflictException("User with this email already exist!")
               }
               if(error.constraint === 'users_number_unique') {
                throw new ConflictException("User with this number already exist!");
               }
            }
            throw error;
        }
        return {
            id: newUser.id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            number: newUser.number,
            role: newUser.role,
            status: newUser.status,
            createdAt: newUser.createdAt,
            updatedAt: newUser.updatedAt
        };
    }
}