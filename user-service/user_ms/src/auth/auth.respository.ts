// import { ConflictException, Injectable } from "@nestjs/common";
// import { DatabaseService } from "../database/database.service.js";

// export interface NewUser {
//     firstName: string;
//     lastName: string;
//     email: string;
//     number: string;
//     password: string;
// }

// export interface InsertedUser {
//     id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     number: string;
//     role: string;
//     status: string;
//     createdAt: Date;
//     updatedAt: Date;
// }

// export interface UserQuery {
//     insertUser(data: NewUser): Promise<InsertedUser>;
//     existByEmail(email: string): Promise<boolean>;

// }

// @Injectable()
// export class AuthRepository implements UserQuery {
//     constructor(private readonly db: DatabaseService) {}

//     async insertUser(data: NewUser): Promise<InsertedUser> {
//             const result = await this.db.query(
//             `INSERT INTO users (first_name, last_name, email, number, password_hash)
//             VALUES ($1, $2, $3, $4, $5)
//             RETURNING
//                 id,
//                 first_name AS "firstName",
//                 last_name AS "lastName",
//                 email,
//                 number,
//                 role,
//                 status,
//                 created_at AS "createdAt",
//                 updated_at AS "updatedAT"`,
//                 [data.firstName, data.lastName, data.email, data.number, data.password]
//         );
//         return result.rows[0] as InsertedUser;
//     }

//     async existByEmail(email: string): Promise<boolean> {
//         const result = await this.db.query(
//             `SELECT * FROM users WHERE email=$1`,
//             [email]
//         )
//         return result.rows.length > 0;
//     }
// }