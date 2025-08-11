import { formBuilderStore, FORM_FIELDS } from 'features/FormBuilder'
import { Button, Card, Flex, Typography, message } from 'antd'
import styles from './FormBuilderLeft.module.scss'
import { type FieldType } from 'shared/types'
import { PaletteItem } from 'shared/ui'

export const FormBuilderLeft = () => {
  const { Title } = Typography
  const [msg, contextHolder] = message.useMessage()

  const handleSave = () => {
    const res = formBuilderStore.validateAll()
    if (res.valid) msg.success('Форма валидна ')
    else {
      const count = res.summary.reduce((acc, x) => acc + x.errors.length, 0)
      msg.error(`Исправьте ошибки: ${count}`)
    }
  }

  const handleAdd = (type: FieldType) => formBuilderStore.addField(type)

  return (
    <Card className={styles.left} variant='borderless'>
      {contextHolder}
      <Flex vertical align='center' gap={12}>
        <Title level={4}>Добавить поле</Title>
        <Flex vertical gap={10} className={styles.list}>
          {FORM_FIELDS.map(({ key, title, subtitle, Icon }) => (
            <PaletteItem
              key={key}
              type={key}
              title={title}
              subtitle={subtitle}
              Icon={Icon}
              onAdd={handleAdd}
            />
          ))}
        </Flex>

        <Flex align='center' justify='center' style={{ marginTop: 16 }}>
          <Button type='primary' onClick={handleSave}>
            Сохранить
          </Button>
        </Flex>
      </Flex>
    </Card>
  )
}
