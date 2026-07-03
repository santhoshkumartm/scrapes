import styles from "@/styles/Home.module.css";
import Image from "next/image";
import Pic2 from "../../../public/images/tree.jpg";
import { useContext, useRef } from "react";
import { TransitionContext } from "@/components/TransitionContext/TransitionContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
export default function index() {
  const text =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
  const { timeline } = useContext(TransitionContext);
  const container = useRef(null);
  const image = useRef(null);

  useGSAP(() => {
    const targets= gsap.utils.toArray(["h1","p", image.current]);
    gsap.fromTo(targets, { opacity: 0,scale:0.8 }, { opacity: 1, scale:1, stagger: 0.1 })
    timeline.add(gsap.to(container.current, { opacity: 0 }));
  }, { scope: container.current });

  return (
    <main ref={container} className={styles.main}>
      <h1>About</h1>
      <p>{text}</p>
      <div ref={image} className={styles.imageContainer}>
        <Image src={Pic2} alt="tree" fill placeholder="blur" />
      </div>
    </main>
  );
}
