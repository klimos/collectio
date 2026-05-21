import { Routes } from '@angular/router';
import { CollectiosPage } from './pages/collectios/collectios';
import { CollectioPage } from './pages/collectio/collectio';
import { NewCollectioPage } from './pages/new-collectio/new-collectio';
import { EditCollectioPage } from './pages/edit-collectio/edit-collectio';
import { ItemPage } from './pages/item/item';
import { NewItemPage } from './pages/new-item/new-item';
import { EditItemPage } from './pages/edit-item/edit-item';
import { NotFoundPage } from './pages/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'collectios',
    pathMatch: 'full',
  },
  {
    path: 'collectios',
    component: CollectiosPage,
  },
  {
    path: 'collectio/:collectioId',
    component: CollectioPage,
  },
  {
    path: 'item/:itemId',
    component: ItemPage,
  },
  {
    path: 'collectios/new',
    component: NewCollectioPage,
  },
  {
    path: 'collectio/:collectioId/new-item',
    component: NewItemPage,
  },
  {
    path: 'collectio/:collectioId/edit',
    component: EditCollectioPage,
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
