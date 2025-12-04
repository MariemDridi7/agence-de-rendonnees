import { Routes } from '@angular/router';

import { TestComponent} from './test/test';
export const routes: Routes = [
    
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./login/login').then(m => m.Login)
  },
  { 
    path: 'accueil', 
    loadComponent: () => import('./accueil/accueil').then(m => m.Accueil)
  },  
  { 
    path: 'contact', 
    loadComponent: () => import('./contact/contact').then(m => m.ContactComponent)
  },
  { 
    path: 'avis', 
    loadComponent: () => import('./avis/avis').then(m => m.AvisComponent)
  },
 {path: 'souhaits', 
    loadComponent: () => import('./souhaits/souhaits').then(m => m.Souhaits)
 }];