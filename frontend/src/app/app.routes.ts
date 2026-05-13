import { Routes } from '@angular/router';
import { CollectionsPage } from './pages/collections/collections';
import { CollectionPage } from './pages/collection/collection';
import { NewCollectionPage } from './pages/new-collection/new-collection';
import { ItemPage } from './pages/item/item';
import { NewItemPage } from './pages/new-item/new-item';
import { EditItemPage } from './pages/edit-item/edit-item';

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
  {
    path: 'collections/new',
    component: NewCollectionPage,
  },
  {
    path: 'collection/:id/new-item',
    component: NewItemPage,
  },
  {
    path: 'item/:id/edit',
    component: EditItemPage,
  },
];
