import { defineConfig, devices } from '@playwright/test'
const port=process.env.PLAYWRIGHT_PORT??'4173'
const url='http://127.0.0.1:'+port
export default defineConfig({
 testDir:'tests',testMatch:'**/*.spec.ts',fullyParallel:true,workers:3,
 timeout:60000, reporter:[['list'],['html',{open:'never'}]],
 use:{baseURL:url,trace:'retain-on-failure',launchOptions:{timeout:20000}},
 projects:[
  {name:'Chromium',use:{...devices['Desktop Chrome']}},
  {name:'Firefox',use:{...devices['Desktop Firefox']}},
  {name:'WebKit',use:{...devices['Desktop Safari']}},
 ],
 webServer:{command:'node scripts/preview.mjs',url,env:{PORT:port},reuseExistingServer:!process.env.CI},
})