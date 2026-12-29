import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./e2e',timeout:90000,use:{launchOptions:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:undefined,baseURL:'http://localhost:5173',trace:'retain-on-failure'},webServer:[{command:'npm run dev -w server',env:{NODE_ENV:'development'},url:'http://localhost:4000/api/health',reuseExistingServer:!process.env.CI},{command:'npm run preview -w client',url:'http://localhost:5173',reuseExistingServer:!process.env.CI}]});



