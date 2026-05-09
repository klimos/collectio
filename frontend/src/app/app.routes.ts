import { Routes } from '@angular/router';
import { Items } from './pages/items/items';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'items/1',
    pathMatch: 'full',
  },
  {
    path: 'items/:collectionId',
    component: Items,
  },
];
