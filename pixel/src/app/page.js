'use client'
import React,{useState} from "react";
import styles from "@/app/page.module.scss";
import Header from "@/components/header/index";
import Menu from "@/components/menu/index";
import PixelCentered from "@/components/pixel/centered/index";
import PixelRight from "@/components/pixel/right/index";
import PixelTop from "@/components/pixel/top/index";
export default function Home() {
  const [menuActive, setMenuActive] = useState(false)
  return (
      <main className={styles.main}>
        <Header setMenuActive={setMenuActive} menuActive={menuActive} />
        <Menu menuActive={menuActive}/>
        {/* <PixelCentered menuActive={menuActive}/> */}
        {/* <PixelRight menuActive={menuActive}/> */}
        <PixelTop menuActive={menuActive}/>
      </main>
  );
}
