import { Collection } from './collection';

export interface Item {
  id: number;
  name: string;
  description: string;
  collection: Collection;
}
