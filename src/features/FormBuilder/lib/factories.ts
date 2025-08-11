import { FORM_FIELDS, type FormFieldConfig } from './formFields'
import {
  FieldTypeEnum,
  type FieldId,
  type TextField,
  type NumberField,
  type ListField,
} from 'shared/types'

export const getConfig = <T extends FieldTypeEnum>(key: T) =>
  FORM_FIELDS.find(
    (f): f is Extract<FormFieldConfig, { key: T }> => f.key === key
  )

export const makeCommon = (id: FieldId, order: number) => ({
  id,
  order,
  errors: [] as string[],
})

export const createTextField = (id: FieldId, order: number): TextField => {
  const conf = getConfig(FieldTypeEnum.TEXT)
  const maxLength = Number(conf?.defaults?.maxLength ?? 100)

  const base = makeCommon(id, order)
  return { ...base, type: FieldTypeEnum.TEXT, maxLength, value: '' }
}

export const createNumberField = (id: FieldId, order: number): NumberField => {
  const base = makeCommon(id, order)
  return { ...base, type: FieldTypeEnum.NUMBER, value: null }
}

export const createListField = (id: FieldId, order: number): ListField => {
  const conf = getConfig(FieldTypeEnum.LIST)
  const options = conf?.defaults?.options ?? ['Опция']

  const base = makeCommon(id, order)
  return { ...base, type: FieldTypeEnum.LIST, options, value: null }
}
