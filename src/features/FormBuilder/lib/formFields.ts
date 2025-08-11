import { FieldTypeEnum } from 'shared/types'
import {
  FontSizeOutlined,
  NumberOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons'

type DefaultsText = { label?: string; required?: boolean; maxLength?: number }
type DefaultsNumber = {
  label?: string
  required?: boolean
  min?: number
  max?: number
}
type DefaultsList = { label?: string; required?: boolean; options?: string[] }

export type FormFieldConfig =
  | {
      key: FieldTypeEnum.TEXT
      title: string
      subtitle: string
      Icon: React.ComponentType
      defaults?: DefaultsText
    }
  | {
      key: FieldTypeEnum.NUMBER
      title: string
      subtitle: string
      Icon: React.ComponentType
      defaults?: DefaultsNumber
    }
  | {
      key: FieldTypeEnum.LIST
      title: string
      subtitle: string
      Icon: React.ComponentType
      defaults?: DefaultsList
    }

export const FORM_FIELDS: FormFieldConfig[] = [
  {
    key: FieldTypeEnum.TEXT,
    title: 'Строка',
    subtitle: 'Текстовое поле',
    Icon: FontSizeOutlined,
    defaults: { label: 'Текст', maxLength: 100 },
  },
  {
    key: FieldTypeEnum.NUMBER,
    title: 'Число',
    subtitle: 'Числовое поле',
    Icon: NumberOutlined,
    defaults: { label: 'Число', min: 0, max: 100 },
  },
  {
    key: FieldTypeEnum.LIST,
    title: 'Список',
    subtitle: 'Список значений',
    Icon: UnorderedListOutlined,
    defaults: { label: 'Список', options: [] },
  },
]
