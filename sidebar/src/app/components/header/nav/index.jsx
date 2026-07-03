import styles from "@/app/components/header/nav/style.module.scss"
import Link from "@/app/components/header/nav/link/index"
import {menuSlide} from "@/app/components/header/anim"
import { motion } from "framer-motion"
import Curve from "@/app/components/header/nav/curve/index"
const index = () => {

    const navItems = [
        {title:"Home",href:"/"},
        {title:"Work",href:"/work"},
        {title:"About",href:"/about"},
        {title:"Contact",href:"/contact"},
    ];


  return (
    <motion.div className={styles.menu}
    variants={menuSlide}
    initial="initial"
    animate="enter"
    exit="exit">
        <div className={styles.body}>
            <div className={styles.nav}>
                <div className={styles.header}>
                    <p>Navigation</p>
                </div>
                    {
                        navItems.map((item,index)=>
                        {
                            return <Link key={index} data={{...item,index}}/>
                        }
                        )
                    }

            </div>
            <div className={styles.footer}>
                    <a>Awwwwards</a>
                    <a>Mobile</a>
                    <a>Email</a>
                    <a>Mobile</a>
            </div>

        </div>
        <Curve/>
    </motion.div>
  )
}

export default index