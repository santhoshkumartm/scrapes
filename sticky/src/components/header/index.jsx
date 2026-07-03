import React,{forwardRef} from 'react'
import styles from '@/components/header/style.module.scss'
import Magnetic from "@/components/magnetic/index";

const Header=forwardRef(function index(props,ref) {
  return (
    <div className={styles.header}>
      <Magnetic>
        <div className={styles.burger}  >
          <div className={styles.bounds} ref={ref}></div>
        </div>
      </Magnetic>
    </div>
  )
})

export default Header;