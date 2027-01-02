import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.shengyuan.twa',
  appName: 'doomlearner',
  webDir: 'dist',
  server: {
    url: 'https://shengyuan.app',
    cleartext: false,
  },
};

export default config;
