import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.meihua.divination',
  appName: '梅花易数',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
