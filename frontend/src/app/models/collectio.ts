import { CollectioType } from './collectio-type';

export interface Collectio {
  id: number;
  name: string;
  collectioType: CollectioType;
  itemCount: number;
}
