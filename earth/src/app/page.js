'use client'
import styles from "@/app/page.module.scss";
import Earth from "@/components/Earth/index"
import dynamic from 'next/dynamic';
import SmoothScroll from '@/components/smoothScroll/index';
import Projects from "@/components/projects/index"

const Earthcomponent = dynamic(() => import('@/components/Earth/index'),
  { 
    ssr: false,
    loading: () => <img src="assets/placeholder.png" />
  },
);

export default function Home() {
  return (
    <SmoothScroll>
    <main className={styles.main}>
      <Earthcomponent />
      <Projects />
    </main> 
    </SmoothScroll>
  );
}
