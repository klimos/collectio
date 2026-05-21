import { Collectio } from './collectio';

export interface Item {
  id: number;
  name: string;
  description: string;
  collectio: Collectio;
}
