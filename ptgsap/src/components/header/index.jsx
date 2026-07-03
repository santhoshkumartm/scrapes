import React from "react";
import styles from "@/styles/Home.module.css";
import Link from "next/link";

const index = () => {
  return (
    <div className={styles.header}>
      <div className={styles.nav}>
        <Link scroll={false} href="/">Home</Link>
        <Link scroll={false} href="/about">About</Link>
        <Link scroll={false} href="/projects">Projects</Link>
      </div>
    </div>
  );
};

export default index;
