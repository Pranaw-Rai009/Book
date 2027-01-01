import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { Jwt, JwtPayload } from "jsonwebtoken";

export interface NewUser {
    firstName: string;
    lastName: string;
    email: string;
    number: string;
    password: string;
}

export interface InsertedUser {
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

export interface UserQuery {
    insertUser(data: NewUser): Promise<InsertedUser>;
    existByEmail(email: string): Promise<boolean>;
    
}

export interface UserAuthByEmail {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    number: string;
    role: string;
    passwordHash: string;
}

export interface UserAuthById {
    id: string;
    email: string;
    role: string;
}

export interface AuthUserByIdForPasswordUpdate {
    id: string;
    passwordHash: string;
    role: string;
    status: string;
}

@Injectable()
export class UserRepository implements UserQuery {
    constructor(private readonly db: DatabaseService) {}

    async insertUser(data: NewUser): Promise<InsertedUser> {
            const result = await this.db.query<InsertedUser>(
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
                [data.firstName, data.lastName, data.email, data.number, data.password]
        );
        return result.rows[0] ?? null;
    }

    async existByEmail(email: string): Promise<boolean> {
        const result = await this.db.query(
            `SELECT * FROM users WHERE email=$1`,
            [email]
        )
        return result.rows.length > 0;
    }

    async authByEmailForLogin(email: string): Promise<UserAuthByEmail | null> {
        const result = await this.db.query<UserAuthByEmail>(
            `SELECT id,
                    first_name as "firstName",
                    last_name as "lastName",
                    email,
                    number,
                    role,
                    password_hash as "passwordHash"
             FROM users
             WHERE email = $1`,
             [email]
        );
        return result.rows[0] ?? null; // return the array unless its null or undefined
    }

    async authByIdForTokenGeneration(id: string | JwtPayload): Promise<UserAuthById | null> {
        const result = await this.db.query<UserAuthById>(
            `SELECT id, email, role 
                    FROM users
                    WHERE id = $1`,
                    [id]
        );
        return result.rows[0] ?? null;
    }

    async authByIdForPasswordUpdate(userId: string): Promise<AuthUserByIdForPasswordUpdate | null> {
        const result = await this.db.query<AuthUserByIdForPasswordUpdate>(
            `SELECT id,
                    password_hash as "passwordHash",
                    role,
                    status
                    FROM users
                    WHERE id = $1`,
                    [userId]
        );
        return result.rows[0] ?? null;
    }

    async updatePasswordById(userId: string, hashedPassword: string): Promise<Boolean> {
        const result = await this.db.query(
            `UPDATE users SET password_hash = $1 WHERE id = $2`,
            [hashedPassword, userId]
        );
        return result.rows.length > 0;
    } 
}