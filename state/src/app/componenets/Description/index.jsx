import Image from "next/image";
import React, { useState } from "react";
import styles from "@/app/componenets/Description/style.module.scss";
import { motion } from "framer-motion";

const index = ({ projects, mousePosition }) => {
  const [index, setIndex] = useState(0);
  const { x, y } = mousePosition;
  return (
    <div className={styles.description}>
      <div className={styles.descriptionContainer}>
        {projects.map(({ name }, i) => {
          return (
            <p key={`p${i}`} onMouseOver={() => setIndex(i)}>
              {name}
            </p>
          );
        })}
      </div>
      <motion.div className={styles.vignette} style={{ x: x, y: y }}>
        <Image
          src={`/images/${projects[index].handle}/about.jpg`}
          fill
          alt="background"
        />
      </motion.div>
    </div>
  );
};

export default index;
