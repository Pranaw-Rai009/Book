import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";

export interface NewUser {
    firstName: string;
    lastName: string;
    email: string;
    number: string;
    passwordHash: string;

    insertUser(data: any): Promise<any>;
}

@Injectable()
export class AuthRepository {
    constructor(private readonly db: DatabaseService) {}

    async insertUser(data: any): Promise<any> {
        const result = await this.db.query(
            `INSERT INTO users (first_name, last_name, email, number, password_hash)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING
                id,
                first_name AS "firstName",
                last_name AS "lastName",
                email,
                number,
                role,
                status,
                created_at AS "createdAt",
                updated_at AS "updatedAT"`,
                [data.firstName, data.lastName, data.email, data.number, data.passwordHash]
        );
        return result.rows[0];
    }
}