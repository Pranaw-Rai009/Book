import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import 'dotenv/config';
import pg from 'pg';
const { Pool } = pg;

function env(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing env var: ${name}`);
    return value;
}

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    readonly pool = new Pool({
        user: env("DB_USER"),
        host: env("DB_HOST"),
        database: env("DB_NAME"),
        password: env("DB_PASSWORD"),
        port: Number(env("DB_PORT"))
    })


    async onModuleInit(): Promise<void> {
        try {
            await this.pool.query('SELECT 1');
        } catch(err) {
            console.log("Database connection failed");
            throw err;
        }
    }

    async onModuleDestroy(): Promise<void> {
        await this.pool.end();
    }
}