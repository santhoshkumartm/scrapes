import React, { useState } from "react";
import { createContext } from "react";
import gsap from "gsap";

const TransitionContext = createContext();

const TransitionContextProvider = ({ children }) => {
  const [timeline, setTimeline] = useState(() => {
    return gsap.timeline({ paused: true });
  });
  return (
    <TransitionContext.Provider
      value={{
        timeline,
        setTimeline,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
};

export { TransitionContext, TransitionContextProvider };
