import { isPostalCode } from "class-validator";
import { DatabaseService } from "../database/database.service.js";

export interface NewUser {
    firstName: string;
    lastName: string;
    email: string;
    number: string;
    passwordHash: string;
}

export class UserRepository {
    constructor(private readonly db: DatabaseService) {}

    async insertUser(data: NewUser): Promise<unknown> {
        const result = await this.db.query(
            `INSERT INTO users (first_name, last_name, email, number, password_hash)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING 
                id,
                first_name as firstName,
                lastName as lastName,
                email,
                number,
                role,
                status,
                created_at as createdAt,
                updated_at as updatedAt`,
                [data.firstName, data.lastName, data.email, data.number, data.passwordHash]
            );

        return result.rows[0];
    }
}