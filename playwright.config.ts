import { defineConfig } from "@playwright/test";
export default defineConfig({
 testDir:"./tests", use:{baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3000",viewport:{width:1440,height:900}},
 projects:[
  {name:"chromium",use:{browserName:"chromium",channel:process.env.CI ? undefined : "chrome"}},
  {name:"firefox",testMatch:"routes.spec.ts",use:{browserName:"firefox"}},
  {name:"webkit",testMatch:"routes.spec.ts",use:{browserName:"webkit"}},
 ],
 webServer:process.env.PLAYWRIGHT_BASE_URL?undefined:{command:"npm run dev -- --hostname 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:true,timeout:120000},
});
