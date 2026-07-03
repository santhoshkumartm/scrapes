import React from "react";
import { getPlaiceholder } from "plaiceholder";
import Image from "next/image";
import styles from "@/components/style.module.scss";
import fs from "node:fs/promises";

const blur = async ({ src }) => {
  const buffer = await fetch(src).then(async (res) => {
    return Buffer.from(await res.arrayBuffer());
  });
  const { color } = await getPlaiceholder(buffer);
  return (
    <div className={styles.container}>
      <p>Blur</p>
      <div style={{ backgroundColor: color.hex }} className={styles.imageContainer}>
        <Image
          src={src}
          fill
          alt="Picture"
        />
      </div>
    </div>
  );
};

export default blur;
