import styles from "@/app/components/header/nav/link/style.module.scss"
import Link from 'next/link'
import { motion } from "framer-motion";
import { slide } from "@/app/components/header/anim";
const index = ({data}) => {
  return (
    <motion.div className={styles.link}
    custom={data.index}
    variants={slide}
    initial="initial"
    animate="enter"
    exit="exit">
        <Link key={data.index} href={data.href}>
            {data.title}
        </Link>
    </ motion.div>
  )
}

export default index