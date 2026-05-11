import { Routes } from '@angular/router';
import { CollectionPage } from './pages/collection/collection';
import { CollectionsPage } from './pages/collections/collections';
import { ItemPage } from './pages/item/item';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'collections',
    pathMatch: 'full',
  },
  {
    path: 'collections',
    component: CollectionsPage,
  },
  {
    path: 'collection/:collectionId',
    component: CollectionPage,
  },
  {
    path: 'item/:id',
    component: ItemPage,
  },
];
