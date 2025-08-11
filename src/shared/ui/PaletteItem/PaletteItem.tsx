import { useRef } from 'react'
import { useDrag } from 'react-dnd'
import { Button, Flex, Typography } from 'antd'
import { PlusCircleOutlined } from '@ant-design/icons'
import { type FieldType } from 'shared/types'
import { DND_TYPES } from 'features/FormBuilder/lib/dnd'
import styles from './PaletteItem.module.scss'

const { Title, Text } = Typography

export type PaletteItemProps = {
  type: FieldType
  title: string
  subtitle: string
  Icon: React.ComponentType
  onAdd: (type: FieldType) => void
}

export const PaletteItem = ({
  type,
  title,
  subtitle,
  Icon,
  onAdd,
}: PaletteItemProps) => {
  const dragRef = useRef<HTMLDivElement>(null)

  const [, drag] = useDrag<{ type: FieldType }>(
    () => ({ type: DND_TYPES.FIELD_PALETTE_ITEM, item: { type } }),
    [type]
  )

  drag(dragRef)

  return (
    <Flex
      ref={dragRef}
      className={styles.item}
      align='center'
      justify='space-between'
    >
      <Flex align='center' gap={10}>
        <span className={styles.typeIcon}>
          <Icon />
        </span>
        <Flex vertical className={styles.texts}>
          <Title level={5} className={styles.title}>
            {title}
          </Title>
          <Text type='secondary' className={styles.subtitle}>
            {subtitle}
          </Text>
        </Flex>
      </Flex>
      <Button
        type='primary'
        shape='round'
        icon={<PlusCircleOutlined />}
        onClick={() => onAdd(type)}
      />
    </Flex>
  )
}
