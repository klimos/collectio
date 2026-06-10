import { AttributeDefinition } from './attribute-definition';

export interface ItemAttribute {
  id: number;
  attributeDefinitionId: number;
  key: string;
  effectiveLabel: string;
  description: string;
  value: string;
}
