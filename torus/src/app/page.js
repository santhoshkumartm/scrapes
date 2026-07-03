'use client'
import styles from "@/app/page.module.scss";
import dynamic from "next/dynamic";

const Scene = dynamic(()=>import("@/components"),{
  ssr: false,
  
})
export default function Home() {
  return (
      <main className={styles.main}>
        <Scene/>
      </main>
  );
}
