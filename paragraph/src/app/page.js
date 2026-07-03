import Paragraph from '@/components/Paragraph'
import Word from '@/components/Word'
import styles from "@/app/page.module.scss";
import Character from "@/components/Character";

export default function Home() {
  const paragraph = "First, I notice the SVG has various paths, groups, gradients, and shapes. The previous example had a heart, and I used stroke-dasharray for the drawing effect."
  return (
      <main className={styles.main}>
        <div className={styles.top}></div>
        {/* <Paragraph  value={paragraph}/> */}
        {/* <Word value={paragraph}/> */}
        <Character value={paragraph}/>
        <div className={styles.bottom}></div>
      </main>
  );
}
