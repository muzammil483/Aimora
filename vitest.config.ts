import {defineConfig} from 'vitest/config';
export default defineConfig({test:{include:['server/src/**/*.test.ts'],environment:'node',env:{NODE_ENV:'test',DATABASE_URL:process.env.INTEGRATION_DATABASE_URL??process.env.DATABASE_URL??'postgresql://test:test@localhost:5432/test'}}});

