import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.org.ngionictemplate',
  appName: 'alias_name',
  webDir: 'www/browser',
  loggingBehavior: 'none',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#F71567',
      splashFullScreen: false,
      splashImmersive: false,
      launchAutoHide: false,
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    LocalNotifications: {
      smallIcon: 'icon',
      iconColor: '#F71567',
      sound: 'beep.wav',},
    CapacitorUpdater: {
      autoUpdate: false,
      statsUrl: '',
    },
  },
  android: {
    buildOptions: {
      keystorePath: '../android-keys/Untitled',
      keystoreAlias: 'alias_name',
    },
  },
};

export default config;
