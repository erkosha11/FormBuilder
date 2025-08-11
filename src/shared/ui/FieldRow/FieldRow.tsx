import { useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useDrag, useDrop } from 'react-dnd'
import {
  Button,
  Flex,
  Input,
  InputNumber,
  Select,
  Space,
  Tag,
  Tooltip,
  Typography,
} from 'antd'
import {
  DeleteOutlined,
  EditOutlined,
  HolderOutlined,
  SaveOutlined,
  CloseOutlined,
} from '@ant-design/icons'
import classNames from 'classnames'
import styles from './FieldRow.module.scss'
import {
  FieldTypeEnum,
  type AnyField,
  type FieldId,
  type TextField,
  type NumberField,
  type ListField,
} from 'shared/types'
import { DND_TYPES } from 'features/FormBuilder'

const { Text } = Typography

type DragRowItem = { index: number }

const typeTag = (t: AnyField['type']) =>
  t === FieldTypeEnum.TEXT ? (
    <Tag>Текст</Tag>
  ) : t === FieldTypeEnum.NUMBER ? (
    <Tag>Число</Tag>
  ) : (
    <Tag>Список</Tag>
  )

const displayValue = (field: AnyField) => {
  if (field.type === FieldTypeEnum.NUMBER) return field.value ?? '—'
  if (field.type === FieldTypeEnum.LIST) return field.value ?? '—'
  const s = (field.value as string) || ''
  return s.trim() === '' ? '—' : s
}

export type FieldRowProps = {
  field: AnyField
  index: number
  isEditing: boolean
  onMove: (dragIndex: number, hoverIndex: number) => void
  onUpdate: (
    id: FieldId,
    patch: Partial<TextField> | Partial<NumberField> | Partial<ListField>
  ) => void
  onSetValue: (id: FieldId, value: string | number | null | undefined) => void
  onRemove: (id: FieldId) => void
  onStartEdit: (id: FieldId) => void
  onSave: (id: FieldId) => void
  onCancel: (id: FieldId) => void
}

export const FieldRow = observer((props: FieldRowProps) => {
  const {
    field,
    index,
    isEditing,
    onMove,
    onUpdate,
    onSetValue,
    onRemove,
    onStartEdit,
    onSave,
    onCancel,
  } = props
  const rowRef = useRef<HTMLDivElement>(null)

  const [, drag] = useDrag<DragRowItem>(
    () => ({ type: DND_TYPES.FIELD_ROW, item: { index } }),
    [index]
  )
  const [, drop] = useDrop<DragRowItem>(
    () => ({
      accept: DND_TYPES.FIELD_ROW,
      hover: (item) => {
        if (item.index !== index) {
          onMove(item.index, index)
          item.index = index
        }
      },
    }),
    [index, onMove]
  )

  drag(drop(rowRef))

  return (
    <div
      ref={rowRef}
      className={classNames(
        styles.row,
        field.errors?.length ? styles.rowError : undefined,
        !isEditing && styles.collapsed
      )}
    >
      <Flex gap={12} className={styles.inner}>
        <Tooltip title='Перетащить'>
          <HolderOutlined className={styles.handle} />
        </Tooltip>

        {!isEditing && (
          <Flex
            gap={15}
            align='center'
            justify='space-between'
            className={styles.collapsedContent}
          >
            <span className={styles.label}>{displayValue(field)}</span>
            <span className={styles.typeChip}>{typeTag(field.type)}</span>
            <Flex gap={5}>
              <Button
                type='text'
                icon={<EditOutlined />}
                onClick={() => onStartEdit(field.id)}
              />
              <Button
                type='text'
                danger
                icon={<DeleteOutlined />}
                onClick={() => onRemove(field.id)}
              />
            </Flex>
          </Flex>
        )}

        {isEditing && (
          <div className={styles.editContent}>
            <Flex align='center' gap={12} wrap>
              {typeTag(field.type)}
              <Space className={styles.editActions}>
                <Button
                  type='primary'
                  icon={<SaveOutlined />}
                  onClick={() => onSave(field.id)}
                >
                  Сохранить
                </Button>
                <Button
                  icon={<CloseOutlined />}
                  onClick={() => onCancel(field.id)}
                >
                  Отмена
                </Button>
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => onRemove(field.id)}
                />
              </Space>
            </Flex>

            <Flex gap={12} wrap className={styles.metaBottom}>
              {field.type === FieldTypeEnum.TEXT && (
                <Space>
                  <Text>Значение</Text>
                  <Input
                    value={(field.value as string) || ''}
                    onChange={(e) => onSetValue(field.id, e.target.value)}
                  />
                </Space>
              )}

              {field.type === FieldTypeEnum.NUMBER && (
                <Space>
                  <Text>Значение</Text>
                  <InputNumber
                    type='number'
                    value={
                      typeof field.value === 'number' ? field.value : undefined
                    }
                    onChange={(v) => onSetValue(field.id, v ?? null)}
                  />
                </Space>
              )}

              {field.type === FieldTypeEnum.LIST && (
                <Space wrap>
                  <Text>Название списка</Text>
                  <Input
                    style={{ minWidth: 180 }}
                    value={(field.value as string) ?? ''}
                    onChange={(e) => onSetValue(field.id, e.target.value)}
                    placeholder='Введите название'
                  />
                  <Text>Опции</Text>
                  <Select
                    mode='tags'
                    style={{ minWidth: 240 }}
                    value={(field as ListField).options}
                    onChange={(opts) => onUpdate(field.id, { options: opts })}
                    placeholder='Введите опцию и Enter'
                  />
                </Space>
              )}
            </Flex>

            {field.errors && field.errors.length > 0 && (
              <ul className={styles.errors}>
                {field.errors.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Flex>
    </div>
  )
})
