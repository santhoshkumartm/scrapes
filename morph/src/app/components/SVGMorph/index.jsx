'use client'
import React,{useState,useEffect} from 'react'
import {interpolate} from "flubber"
import { motion, animate, useMotionValue, useTransform } from 'framer-motion';

const index = ({paths}) => {
    const [indexOfPath, setIndexOfPath] = useState(0);
    const progress = useMotionValue(indexOfPath);
    const getIndex= paths.map((_,i)=>i)
    const path = useTransform(progress, getIndex, paths ,{
        mixer:(a,b)=>interpolate(a,b,{maxSegmentLength:1})
    })
    
    useEffect(() => {
        // const interpolator = interpolate(paths[0], paths[1]);
        // const targetPath= interpolator(1);
        // path.current.setAttribute("d", targetPath)


        animate(progress,indexOfPath,{
            duration:0.5,
            delay:0.4,
            ease:"easeInOut",
            onComplete: () => {
                if(indexOfPath===paths.length-1){
                    setIndexOfPath(1)
                    progress.set(0)
                }
                else{
                    setIndexOfPath(indexOfPath+1)
                }
            }
           
        })
    },[indexOfPath])
    return (
        <motion.path  d={path}  />
    )
}

export default index