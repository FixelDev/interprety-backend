import { execSync } from 'node:child_process';
import { PostgreSqlContainer } from '@testcontainers/postgresql';

export async function setup() {
    const container = await new PostgreSqlContainer('postgres:16-alpine').start();
    const connectionUri = container.getConnectionUri();

    process.env.DATABASE_URL = connectionUri;

    execSync('npx prisma db push', {
        stdio: 'inherit',
        env: {
            ...process.env,
            DATABASE_URL: connectionUri,
        },
    });

    return async () => {
        await container.stop();
    };
}