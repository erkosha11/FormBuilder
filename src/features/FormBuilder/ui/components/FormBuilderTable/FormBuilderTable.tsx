import { formBuilderStore, DND_TYPES } from 'features/FormBuilder'
import { Card, Empty, Flex, Typography } from 'antd'
import styles from './FormBuilderTable.module.scss'
import { type AnyField } from 'shared/types'
import { observer } from 'mobx-react-lite'
import { FieldRow } from 'shared/ui'
import { useDrop } from 'react-dnd'
import { useRef } from 'react'

const { Title, Text } = Typography

export const FormBuilderTable = observer(() => {
  const arenaRef = useRef<HTMLDivElement>(null)

  const [{ isOver }, drop] = useDrop<
    { type: AnyField['type'] },
    void,
    { isOver: boolean }
  >(
    () => ({
      accept: [DND_TYPES.FIELD_PALETTE_ITEM],
      drop: (item) => {
        formBuilderStore.addField(item.type)
      },
      collect: (monitor) => ({ isOver: monitor.isOver() }),
    }),
    []
  )

  drop(arenaRef)

  return (
    <Card className={styles.table} variant='borderless'>
      <Flex vertical gap={12}>
        <Title level={4}>Поля формы</Title>
        <Text type='secondary'>
          Перетащите поля сюда или используйте кнопки добавления
        </Text>

        <div
          ref={arenaRef}
          className={styles.arena}
          data-over={isOver ? 'true' : 'false'}
        >
          {formBuilderStore.fields.length === 0 && (
            <Empty description='Перетащите элемент из левой панели' />
          )}

          <Flex vertical gap={12}>
            {formBuilderStore.fields.map((f, i) => (
              <FieldRow
                key={f.id}
                field={f}
                index={i}
                isEditing={formBuilderStore.isEditing(f.id)}
                onMove={formBuilderStore.moveField}
                onUpdate={formBuilderStore.updateField}
                onSetValue={formBuilderStore.setValue}
                onRemove={formBuilderStore.removeField}
                onStartEdit={formBuilderStore.startEdit}
                onSave={formBuilderStore.saveField}
                onCancel={formBuilderStore.stopEdit}
              />
            ))}
          </Flex>
        </div>
      </Flex>
    </Card>
  )
})
