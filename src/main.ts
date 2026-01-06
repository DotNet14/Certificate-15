import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Receipt } from './app/receipt/receipt';

bootstrapApplication(Receipt, appConfig)
  .catch((err) => console.error(err));
