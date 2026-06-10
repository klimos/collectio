import { AttributeValueRequest } from './attribute-value-request';

export interface ItemRequest {
  name: string;
  description: string;
  collectioId: number;
  attributes: AttributeValueRequest[];
}
