import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(DatabaseService.name);
    private readonly pool: Pool;
    constructor(config: ConfigService) {
        this.pool = new Pool({
            user: config.getOrThrow<string>("DB_USER"),
            host: config.getOrThrow<string>("DB_HOST"),
            database: config.getOrThrow<string>("DB_NAME"),
            password: config.getOrThrow<string>("DB_PASSWORD"),
            port: Number(config.getOrThrow("DB_PORT"))
        })
    }
    
    async onModuleInit(): Promise<void> {
        try {
            await this.pool.query('SELECT 1');
            this.logger.log("*** Connected to PostgreSQL ***");
        } catch (err) {
            this.logger.error("Database connection failed");
            throw err;
        }
    }

    query(sql: string, params: any[] = []) {
        return this.pool.query(sql, params);
    }

    async onModuleDestroy(): Promise<void> {
        await this.pool.end();
    }
}