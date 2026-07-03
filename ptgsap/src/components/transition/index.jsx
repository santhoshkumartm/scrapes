import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useContext } from "react";
import { TransitionContext } from "@/components/TransitionContext/TransitionContext";

gsap.registerPlugin(useGSAP);
const index = ({ children }) => {
  const [displayChildren, setDisplayChildren] = useState(children);
  const { timeline } = useContext(TransitionContext);
  useGSAP(() => {
    if (children.key !== displayChildren.key) {
      timeline.play().then(() => {
        setDisplayChildren(children);
        window.scrollTo(0, 0);
        timeline.pause().clear();
      });
    }
  }, [children]);

  return <div>{displayChildren}</div>;
};

export default index;
