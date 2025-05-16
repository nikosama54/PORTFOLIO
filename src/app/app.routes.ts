import { Routes } from '@angular/router';
import { AppComponent } from './app.component';

export const routes: Routes = [
  { path: '', component: AppComponent }, // o un WrapperComponent si lo tienes
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
