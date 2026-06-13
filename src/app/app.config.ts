import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { environment } from '../environments/environment';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // Explicitly initializing your core Yori App config
    provideFirebaseApp(() => initializeApp(environment.firebase)),

    // Injecting the modular functional feature instances
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
