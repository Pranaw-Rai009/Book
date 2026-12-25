import bcrypt from 'bcrypt';

const saltRounds: number = 12;
export async function hashPassword(newPassword: string): Promise<string> {
    return await bcrypt.hash(newPassword, saltRounds);
}

export async function comparePassword(plainPassword: string, hashedPassword: string): Promise<Boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
}