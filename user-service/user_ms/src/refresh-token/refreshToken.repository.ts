import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";

export interface NewRefreshToken {
    userId: string;
    hashedToken: string;
    expiryDate: Date
}

@Injectable()
export class RefreshTokenRepository {
    constructor(private readonly db: DatabaseService) {}

    async insertToken(data: NewRefreshToken): Promise<void> {
        const result = await this.db.query(
            `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)`,
            [data.userId, data.hashedToken, data.expiryDate]
        );
    }
}