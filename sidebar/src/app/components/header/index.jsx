'use client'

import React,{useState} from 'react'
import styles from '@/app/components/header/style.module.scss'
import Nav from "@/app/components/header/nav/index";
import {AnimatePresence} from 'framer-motion'

const index = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <>
    <div onClick={() => setIsOpen(!isOpen)} className={styles.button}>
        <div className={` ${styles.burger} ${isOpen ? styles.burgeropen : ""}`}>

        </div>
    </div>
    <AnimatePresence mode="wait">
    {isOpen && <Nav/>}
    </AnimatePresence>
    </>
  )
}

export default index