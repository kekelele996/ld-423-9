import { DataType } from './enums';

export interface NormalRange {
  min: number;
  max: number;
}

export interface ColumnDefinition {
  name: string;
  type: DataType;
  normalRange?: NormalRange;
}

export type DatasetRow = Record<string, string | number | boolean | null>;

export interface Dataset {
  id: string;
  name: string;
  description: string;
  sourceFileName: string;
  importedAt: string;
  rowCount: number;
  columnCount: number;
  columns: ColumnDefinition[];
  tags: string[];
  data: DatasetRow[];
}
