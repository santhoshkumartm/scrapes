import Image from "next/image";
import styles from "@/app/page.module.scss";
import FloatingShape from "@/components/floatingShape";

export default function Home() {
  return (
      <main className={styles.main}>
        <FloatingShape />
      </main>
  );
}
