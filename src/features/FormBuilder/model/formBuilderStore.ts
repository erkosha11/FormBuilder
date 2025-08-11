import { makeAutoObservable } from 'mobx'
import { nanoid } from 'nanoid'
import {
  FieldTypeEnum,
  type AnyField,
  type FieldId,
  type FieldType,
  type TextField,
  type NumberField,
  type ListField,
} from 'shared/types'
import {
  createListField,
  createNumberField,
  createTextField,
} from 'features/FormBuilder'

class FormBuilderStore {
  fields: AnyField[] = []
  dirty = false
  editingId: FieldId | null = null

  constructor() {
    makeAutoObservable(this)
  }

  startEdit = (id: FieldId) => {
    this.editingId = id
  }
  stopEdit = () => {
    this.editingId = null
  }
  isEditing = (id: FieldId) => this.editingId === id

  saveField = (id: FieldId) => {
    this.validateOne(id)
    this.stopEdit()
  }

  addField = (type: FieldType) => {
    const id = nanoid()
    const order = this.fields.length
    if (type === FieldTypeEnum.TEXT)
      this.fields.push(createTextField(id, order))
    else if (type === FieldTypeEnum.NUMBER)
      this.fields.push(createNumberField(id, order))
    else if (type === FieldTypeEnum.LIST)
      this.fields.push(createListField(id, order))
    this.dirty = true
  }

  removeField = (id: FieldId) => {
    this.fields = this.fields.filter((f) => f.id !== id)
    if (this.editingId === id) this.stopEdit()
    this.reindex()
    this.dirty = true
  }

  updateField = (
    id: FieldId,
    patch: Partial<TextField> | Partial<NumberField> | Partial<ListField>
  ) => {
    const idx = this.fields.findIndex((f) => f.id === id)
    if (idx === -1) return
    this.fields[idx] = { ...this.fields[idx], ...patch } as AnyField
    this.dirty = true
  }

  moveField = (dragIndex: number, hoverIndex: number) => {
    const next = [...this.fields]
    const [removed] = next.splice(dragIndex, 1)
    next.splice(hoverIndex, 0, removed)
    this.fields = next
    this.reindex()
    this.dirty = true
  }

  setValue = (id: FieldId, value: string | number | null | undefined) => {
    const field = this.fields.find((f) => f.id === id)
    if (!field) return

    if (field.type === FieldTypeEnum.TEXT) {
      this.updateField(id, { value: (value ?? '') as string })
    } else if (field.type === FieldTypeEnum.NUMBER) {
      const v = typeof value === 'number' || value == null ? value : NaN
      this.updateField(id, { value: v as number | null | undefined })
    } else if (field.type === FieldTypeEnum.LIST) {
      this.updateField(id, { value: value as string | null | undefined })
    }

    this.validateOne(id)
  }

  validateOne = (id: FieldId): string[] => {
    const field = this.fields.find((f) => f.id === id)
    if (!field) return []
    const errors: string[] = []

    if (field.type === FieldTypeEnum.TEXT) {
      const v = String(field.value ?? '')
      if (
        (field as TextField).maxLength &&
        v.length > (field as TextField).maxLength!
      ) {
        errors.push(
          `Превышена максимальная длина: ${(field as TextField).maxLength}`
        )
      }
    }

    if (field.type === FieldTypeEnum.NUMBER) {
      const v = field.value
      if (typeof v !== 'number' || Number.isNaN(v)) {
        errors.push('Введите число')
      }
    }

    if (field.type === FieldTypeEnum.LIST) {
      const opts = (field as ListField).options
      if (!opts || opts.length === 0) {
        errors.push('Добавьте хотя бы одну опцию')
      }
    }

    field.errors = errors
    return errors
  }

  validateAll = () => {
    const summary = this.fields.map((f) => ({
      id: f.id,
      errors: this.validateOne(f.id),
    }))
    const valid = summary.every((x) => x.errors.length === 0)
    return { valid, summary }
  }

  private reindex = () => {
    this.fields = this.fields.map((f, i) => ({ ...f, order: i }))
  }
}

export const formBuilderStore = new FormBuilderStore()
