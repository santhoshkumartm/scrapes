import Image from "next/image";
import styles from "@/app/page.module.scss";
import Textbox from "@/components/textbox/index";
import Top from "@/components/top/index";

export default function Home() {
  return (
    <main className={styles.main}>
      <Top />
      <Textbox />
    </main>
  );
}
