export enum FieldTypeEnum {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
  LIST = 'LIST',
}

export type FieldType =
  | FieldTypeEnum.TEXT
  | FieldTypeEnum.NUMBER
  | FieldTypeEnum.LIST

export type FieldId = string

export type FieldBase = {
  id: FieldId
  type: FieldType
  order: number
  errors: string[]
}

export type TextField = FieldBase & {
  type: FieldTypeEnum.TEXT
  maxLength?: number
  value?: string
}

export type NumberField = FieldBase & {
  type: FieldTypeEnum.NUMBER
  min?: number
  max?: number
  value?: number | null
}

export type ListField = FieldBase & {
  type: FieldTypeEnum.LIST
  options: string[]
  value?: string | null
}

export type AnyField = TextField | NumberField | ListField
