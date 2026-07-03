import React from 'react'
import styles from "./style.module.css"
const { useState } = React
import Image from 'next/image'
import { useRef } from 'react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

const index = () => {
    const [selectedProject,setSelectedProject]=useState(0);
    const imageref=useRef(null);
    const projects=[
        {
            title: "Project 1",
            src:"/images/salar_de_atacama.jpg",
        },{
            title: "Project 2",
            src:"/images/miniques_lagoon.jpg",
        },{
            title: "Project 3",
            src:"/images/miscani_lake.jpeg",
        },{
            title: "Project 4",
            src:"/images/valle_de_la_muerte.jpeg",
        }
    ];

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.create({
            trigger: imageref.current,
            start:"-=100px",
            end:document.documentElement.offsetHeight,
            pin:true,
        });
    }, []);
  return (
    <div className={styles.projects}>
        <div className={styles.projectsDescription}>
            <div ref={imageref} className={styles.imageContainer}>
                <Image
                src={projects[selectedProject].src}
                alt="project"
                fill
                />
            </div>
            <div className={styles.column}>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. In quidem magni eveniet veniam fugit! Id ad ullam saepe voluptatem, deserunt tenetur dolores. Minima quod, ullam velit odit inventore laborum eligendi?
            </div>
            <div className={styles.column}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas cum non maiores exercitationem voluptatibus a nobis reprehenderit cupiditate ratione id. Voluptas repellat natus cupiditate consectetur. Magnam eligendi ullam nostrum libero.
            </div>
        </div>
        <div className={styles.projectsList}>
                {
                    projects.map((project,index)=>{
                        return <div className={styles.projectEl} key={`p_${index}`} onMouseOver={()=>{setSelectedProject(index)}}>
                            <p>{project.title}</p>
                        </div>
                    })
                }
            </div>
    </div>
  )
}

export default index