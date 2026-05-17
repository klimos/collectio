import { Routes } from '@angular/router';
import { CollectionsPage } from './pages/collections/collections';
import { CollectionPage } from './pages/collection/collection';
import { NewCollectionPage } from './pages/new-collection/new-collection';
import { EditCollectionPage } from './pages/edit-collection/edit-collection';
import { ItemPage } from './pages/item/item';
import { NewItemPage } from './pages/new-item/new-item';
import { EditItemPage } from './pages/edit-item/edit-item';
import { NotFoundPage } from './pages/not-found/not-found';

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
    path: 'item/:itemId',
    component: ItemPage,
  },
  {
    path: 'collections/new',
    component: NewCollectionPage,
  },
  {
    path: 'collection/:collectionId/new-item',
    component: NewItemPage,
  },
  {
    path: 'collection/:collectionId/edit',
    component: EditCollectionPage,
  },
  {
    path: 'item/:itemId/edit',
    component: EditItemPage,
  },
  {
    path: 'not-found',
    component: NotFoundPage,
  },
  {
    path: '**',
    component: NotFoundPage,
  },
];
