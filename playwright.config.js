// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';


 
const config = ({
  testDir: './tests',
  testMatch:'**/*.spec.js',
  retries : 1,
  timeout: 40 *1000,
  expect :{
    timeout: 40 *1000
  },
  reporter : 'html',
  
  use: {
    
       browserName : 'chromium',
       headless : false,
       screenshot : 'on',
       video : 'retain-on-failure',
       trace : 'retain-on-failure'

   
  }

  
   
});
module.exports = config

