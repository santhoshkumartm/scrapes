import styles from "@/app//header/nav/image/style.module.scss"
import Image from "next/image"
import { opacity } from "@/app/header/anim"
import { motion } from "framer-motion"
const index = ({src,isActive}) => {
  return (
    <motion.div variants={opacity} animate={isActive ? "open" : "closed"} className={styles.imageContainer}>
        <Image 
        fill={true}
        src={`${src}`}
        alt="image"
         />
    </motion.div>
  )
}

export default index