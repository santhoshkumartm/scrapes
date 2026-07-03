import React from 'react'
import styles from "@/components/pixel/centered/style.module.scss"
import {motion} from "framer-motion"

const anim={
    initial:{
        opacity:0
    },
    visible: (i)=>({
        opacity:1,
        transition: {
            duration: 0,
            delay: i*0.02
        }
    }),
    exit: (i)=>({
        opacity:0,
        transition: {
            duration: 0,
            delay: i*0.02
        }
    })
}

const index = ({menuActive}) => {
    const shuffle = (a)=>{
        var j, x, i;
        for (i = a.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1));
            x = a[i];
            a[i] = a[j];
            a[j] = x;
        }
        return a;
    }
    
    const getBlocks = () => {
        const {innerWidth,innerHeight} = window;
        const blockSize = innerWidth*0.05;
        const amountOfBlocks = Math.ceil(innerHeight/blockSize);
        const delays=shuffle(Array.from({length: amountOfBlocks}).map((_,i) =>i));
        return delays.map((randomDelay,i) => {
            return <motion.div custom={randomDelay} key={i} className={styles.block} variants={anim} initial="initial" animate={menuActive?"visible":"exit"}></motion.div>
        })
    }

  return (
    <div className={styles.pixelBackground}>
        {
            [...Array(20)].map((_,i) => {
                return (<div key={i} className={styles.column} >
                    {
                        getBlocks()
                    }
                </div>)
            })
        }
    </div>
  )
}

export default index