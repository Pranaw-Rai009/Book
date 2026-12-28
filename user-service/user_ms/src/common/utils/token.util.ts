import jwt, {type SignOptions} from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

const config = new ConfigService();
type Expiry = SignOptions['expiresIn'];

export function generateAccessToken(user: {id: string, email: string, role: string}): string {
    return jwt.sign (
    {
        id: user.id,
        email: user.email,
        role: user.role
    },
    config.getOrThrow<string>("ACCESS_TOKEN_SECRET"),
    {
        expiresIn: config.getOrThrow<SignOptions['expiresIn']>("ACCESS_TOKEN_EXPIRY")
    }
)
}

export function generateRefreshToken(user: {id: string}): string {
    return jwt.sign(
    {
        id: user.id
    },
    config.getOrThrow<string>("REFRESH_TOKEN_SECRET"),
    {
        expiresIn: config.getOrThrow<SignOptions['expiresIn']>("REFRESH_TOKEN_EXPIRY")
    }
)
}