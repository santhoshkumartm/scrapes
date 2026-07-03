import React from 'react'
import styles from "@/components/top/style.module.scss"
import Code from '@/components/top/code/index'
import Output from '@/components/top/output/index'
const index = () => {
  return (
    <div className={styles.top}>
        {/* <Code /> */}
        <Output />
    </div>
  )
}

export default index