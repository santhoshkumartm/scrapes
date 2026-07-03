'use client'
import styles from "@/app/page.module.scss";
import Header from "@/components/header/index";
import Cursor from "@/components/stickyCursor/index";
import {useRef} from "react";


export default function Home() {
  const stickyElement = useRef(null);
  return (
      <main className={styles.main}>
        <Header ref={stickyElement}/>
        <Cursor stickyElement={stickyElement} />
      </main>
      
  );
}
