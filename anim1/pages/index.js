`use client`
import styles from "@/styles/Home.module.css";
import Project from "@/components/project/index";
import React,{useState} from 'react'
import Model from "@/components/model/index";

const Home = () => {

  const projects = [
    {
      title: "Project 1",
      src: "img1.jpg",
      color: "#000000",
    }, {
      title: "Project 2",
      src: "img2.jpg",
      color: "#BCBCBC",
    }, {
      title: "Project 3",
      src: "img3.jpg",
      color: "#EFE8D3",
    }, {
      title: "Project 4",
      src: "img4.jpg",
      color: "#F5F5F5",
    }
  ]

  const [model,setMdoel]=useState({active:false,index:0,src:"",title:""})
  return (
    <main className={styles.main}>
      <div className={styles.body}>
        {projects.map((project, index) => {
          return <Project key={index}  index={index} title={project.title} setMdoel={setMdoel}/>
        }
        )}
      </div>
      <Model projects={projects}  model={model}/>
    </main>
  )
}

export default Home