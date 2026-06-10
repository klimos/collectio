export interface AttributeDefinition {
  id: number;
  key: string;
  label: string;
  effectiveLabel?: string;
  description: string;
  required: boolean;
  displayOrder: number;
}
