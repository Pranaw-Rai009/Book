import { UserRepository } from "../../user/user.repository.js";
import { BadRequestException, flatten, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { compareSecret, hashSecret } from "../../common/utils/passwordHash.util.js";
import { Logger } from '@nestjs/common'

export interface UserPasswords {
    newPasswordOne: string;
    newPasswordTwo: string;
    currentPassword: string
}

@Injectable()
export class UpdateUserPasswordService {
    private readonly logger = new Logger (
        UpdateUserPasswordService.name
    );

    constructor (private readonly userRepository: UserRepository) {}
    async execute(userId: string, data: UserPasswords) { 
        const user = await this.userRepository.authByIdForPasswordUpdate(userId);
        if(!user) throw new UnauthorizedException("Invalid Credentials!");
        if(user!.status === 'disabled') {
            this.logger.warn('Password update rejected: disabled account!');
            throw new UnauthorizedException("Invalid Id! Cannot Proceede");
        }
        const {newPasswordOne, newPasswordTwo, currentPassword} = data;
        if(typeof currentPassword !== 'string' || currentPassword.length < 8 || Buffer.byteLength(currentPassword) > 72) {
            throw new UnauthorizedException("Incorrect Old password");
        }

        const isOldPasswordCorrect = await compareSecret(currentPassword, user?.passwordHash!);
        if(isOldPasswordCorrect === false) {
            throw new UnauthorizedException("Incorrect Current Password!");
        }

        if((typeof newPasswordOne !== 'string' || newPasswordOne.length < 8 || Buffer.byteLength(newPasswordOne) > 72) || (typeof newPasswordTwo !== 'string' || newPasswordTwo.length < 8 || Buffer.byteLength(newPasswordTwo) > 72)){
            throw new BadRequestException("New Passwords must be string and with in 8-72 character length");
        }

        if(newPasswordOne !== newPasswordTwo) {
            throw new BadRequestException("New Passwords donot match!");
        }

        if(newPasswordOne === currentPassword) {
            throw new BadRequestException("New Password Must be differnt!");
        }

        const newHashedPassword = await hashSecret(newPasswordOne);

        try {
            await this.userRepository.updatePasswordById(userId, newHashedPassword);
            this.logger.log('Password updated successfully');
            return {message: "Password Changed Successfully"}
        } catch(err) {
            this.logger.error(
                'Password Update Failed!',
                err instanceof Error ? err.stack : String(err)
            );
            throw new InternalServerErrorException('Internal Server Error!');
        }
    }
}