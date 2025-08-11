import { FormBuilderLeft, FormBuilderTable } from 'features/FormBuilder'
import { HTML5Backend } from 'react-dnd-html5-backend'
import styles from './FormBuilder.module.scss'
import { DndProvider } from 'react-dnd'
import { Flex } from 'antd'

export const FormBuilder = () => {
  return (
    <DndProvider backend={HTML5Backend}>
      <Flex align='center' justify='center' className={styles.wrapper}>
        <Flex
          align='start'
          justify='center'
          gap={20}
          wrap
          className={styles.cards}
        >
          <FormBuilderLeft />
          <FormBuilderTable />
        </Flex>
      </Flex>
    </DndProvider>
  )
}
