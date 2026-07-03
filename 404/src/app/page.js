'use client'
import Image from "next/image";
import styles from "@/app/page.module.scss";
import Glasscomp from "@/components/glass/index";

export default function Home() {
  return (
    <main className={styles.main}>
      <Glasscomp />
    </main>
  );
}


