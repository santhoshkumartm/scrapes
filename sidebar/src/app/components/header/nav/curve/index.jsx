import styles from "@/app/components/header/nav/curve/style.module.scss"
import { motion } from "framer-motion"
const index = () => {

  const initialPath=`M100 0 L100 ${window.innerHeight}  Q-100 ${window.innerHeight/2} 100 0`;
  const targetPath=`M100 0 L100 ${window.innerHeight}  Q100 ${window.innerHeight/2} 100 0`;

  const transition = {
    duration: 1,
    ease: [0.76, 0, 0.24, 1],

}


  const pathAnimation = {

    initial:{
      d:initialPath
    },
    enter:{
      d:targetPath,
      transition:transition,
    },
    exit:{
      d:initialPath ,
      transition:transition,

    }
  }
  
  return (

    <svg className={styles.svgCurve}> 
        <motion.path variants={pathAnimation} initial="initial" animate="enter" exit="exit"  d={initialPath}></motion.path>
    </svg>
  )
}

export default index