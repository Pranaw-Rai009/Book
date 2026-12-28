import bcrypt from 'bcrypt';

const saltRounds: number = 12;
export async function hashSecret(newSecret: string): Promise<string> {
    return await bcrypt.hash(newSecret, saltRounds);
}

export async function compareSecret(plainSecret: string, hashedSecret: string): Promise<Boolean> {
    return await bcrypt.compare(plainSecret, hashedSecret);
}