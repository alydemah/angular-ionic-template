import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  isDevMode,
  enableProdMode,
} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideIonicAngular, IonicRouteStrategy } from '@ionic/angular/standalone';
import { Capacitor } from '@capacitor/core';
import { provideServiceWorker } from '@angular/service-worker';

import {
  PreloadAllModules,
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withHashLocation,
  withPreloading,
} from '@angular/router';

import { environment } from './environments/environment';

import { routes } from './app.routes';

if (environment.production) {
  enableProdMode();
  window.console.log = () => { }
}

function shouldEnableServiceWorker(): boolean {
  const platform = Capacitor.getPlatform();
  const isWebPlatform = platform === 'web';

  const shouldEnable = isWebPlatform && (environment.production || !isDevMode());

  console.log(
    `[ServiceWorker] Platform detected: ${platform}, production: ${
      environment.production
    }, devMode: ${isDevMode()}, enabling SW: ${shouldEnable}`
  );

  return shouldEnable;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideAnimations(),
    provideIonicAngular({
      mode: 'ios',
      swipeBackEnabled: true,
      innerHTMLTemplatesEnabled: true,
    }),
    provideRouter(routes),
    provideServiceWorker('ngsw-worker.js', {
      enabled: shouldEnableServiceWorker(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    environment.offline
      ? provideRouter(
          routes,
          withComponentInputBinding(),
          withPreloading(PreloadAllModules),
          withHashLocation()
        )
      : provideRouter(routes, withComponentInputBinding()),
  ],
};
