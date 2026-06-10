import { CollectioSummary } from './collectio-summary';
import { ItemAttribute } from './item-attribute';

export interface Item {
  id: number;
  name: string;
  description: string;
  collectio: CollectioSummary;
  attributes: ItemAttribute[];
}
