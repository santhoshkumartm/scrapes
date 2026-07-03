import styles from "@/app/page.module.scss";
import { projects } from "@/app/data";
import Double from "@/app/components/Double";
export default function Home() {
  return (
      <main className={styles.main}>
        <h1> lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod?</h1>

        <div className={styles.gallery}>
            <Double project={[projects[0],projects[1]]}/>
            <Double project={[projects[2],projects[3]]} reverse/>
            <Double project={[projects[4],projects[5]]}/>
            <Double project={[projects[6],projects[7]]} reverse/>
        </div>
      </main>
      
  );
}
