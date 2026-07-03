'use client'
import React,{useRef,useState,useEffect} from 'react'
import styles from "@/app/components/play/style.module.scss";
import {shape1, shape2, shape1_morphed, shape2_morphed} from "@/app/components/play/paths";

import Svgmorph from "@/app/components/SVGMorph/index";

const index = () => {
  return (
    <div className={styles.container}>
        <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 135 200">
            <Svgmorph paths={[shape1,shape1_morphed,shape1]} />
            <Svgmorph paths={[shape2,shape2_morphed,shape2]} />
        </svg>
    </div>
  )
}



export default index