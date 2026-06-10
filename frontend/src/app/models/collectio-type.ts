import { AttributeDefinition } from './attribute-definition';

export interface CollectioType {
  id: number;
  name: string;
  attributes: AttributeDefinition[];
}
