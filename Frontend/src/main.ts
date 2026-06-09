// In: src/main.ts
import 'zone.js'; // <-- ADD THIS AS THE FIRST LINE

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <-- FIX 1: Import AppComponent, not App

bootstrapApplication(AppComponent, appConfig) // <-- FIX 2: Use AppComponent, not App
  .catch((err) => console.error(err));