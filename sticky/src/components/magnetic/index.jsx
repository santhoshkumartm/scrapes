import React,{useState,useRef} from 'react'
import {motion} from 'framer-motion'

const index = ({children}) => {

    const [position,setPosition]=useState({x:0,y:0})
    const ref=useRef(null)
    const handleMouseMove=(e)=>{
        const {clientX,clientY}=e;
        const {top,left,height,width}=ref.current.getBoundingClientRect();
        const middle={x:clientX-(left-width/2),y:clientY-(top-height/2)};
        setPosition({x:(middle.x)*0.1,y:(middle.y)*0.1})
    }
    const handleMouseLeave=(e)=>{
        setPosition({x:0,y:0})
    }
    const {x,y}=position
  return (
    <motion.div  
        style={{ position:"relative"}}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{x,y}}
        transition={{type:"spring",stiffness:350,damping:5,mass:0.5}}
        ref={ref}
    >
        {children}
    </motion.div>
  )
}

export default index