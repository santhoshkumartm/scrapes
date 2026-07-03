'use client'
import React, { useState, useEffect } from "react";
import styles from "@/components/textbox/style.module.scss";
import { Send, LucideRedo2, Settings } from "lucide-react";
import DropdownSection from "@/components/dropdown/DropdownSection";
import { generateAnimation } from "@/utils/openRouter";
import { useDispatch } from "react-redux";
import { setResult } from "@/redux/slices/animationSlice";
// import Header from "@/components/header/index";
import { AnimatePresence } from "framer-motion";
import Nav from "@/components/nav/index";

const index = () => {
  // Define options for each dropdown
  const animationStyleOptions = ["fade", "slide", "zoom", "bounce", "flip"];
  const websiteTypeOptions = ["landing page", "e-commerce", "portfolio", "blog", "corporate"];
  const userPerceptionOptions = ["smooth", "crisp", "fluid", "responsive", "intuitive"];
  const emotionOptions = ["happy", "excited", "inspired", "confident", "relaxed"];
  const transitionTypeOptions = ["fade", "slide", "dissolve", "wipe", "reveal"];
  const emotionFeelOptions = ["happy", "calm", "energetic", "professional", "playful"];
  const imageUsageOptions = ["images", "svg", "icons"];

  // Redux dispatch
  const dispatch = useDispatch();

  // Set initial state for each variable
  const [animationStyle, setAnimationStyle] = useState("fade");
  const [websiteType, setWebsiteType] = useState("landing page");
  const [emotionFeel, setEmotionFeel] = useState("happy");
  const [userPerception, setUserPerception] = useState("smooth");
  const [transitionType, setTransitionType] = useState("fade");
  const [emotion, setEmotion] = useState("happy");
  const [imageUsage, setImageUsage] = useState("images");
  const [showDropdowns, setShowDropdowns] = useState(true);
  const [textContent, setTextContent] = useState("");
  const [originalText, setOriginalText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Generate input text based on selected values
  const generateTemplateText = () => {
    return `I need a ${animationStyle} animation for my ${websiteType} website.  
I want ${emotionFeel} transitions with a ${userPerception} feel using ${imageUsage}.  
Please use ${transitionType} effects.  
I want to feel ${emotion} when I see the animation.  
The animation should primarily use ${imageUsage}, and if it's ${animationStyle}.`;
  };

  // Initialize text content on first render and when dropdown values change
  useEffect(() => {
    const generatedText = generateTemplateText();
    setTextContent(generatedText);
    setOriginalText(generatedText);
  }, [animationStyle, websiteType, emotionFeel, userPerception, transitionType, emotion, imageUsage]);

  // Handle send button click
  const handleSend = async () => {
    if (!textContent.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await generateAnimation(textContent);
      // Update Redux store with the result
      dispatch(setResult(response));
      // Optionally hide dropdowns after sending
      setShowDropdowns(false);
    } catch (error) {
      console.error("Error generating animation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle redo button click
  const handleRedo = () => {
    setTextContent(originalText);
    setShowDropdowns(false);
  };

  return (
    <div className={styles.textbox}>
      <AnimatePresence mode="wait">
      {showDropdowns && (
          <Nav />
        // <div className={styles.dropdownWrapper}>
        // <DropdownSection 
        //   onClose={() => setShowDropdowns(false)}
        //   animationStyle={animationStyle}
        //   setAnimationStyle={setAnimationStyle}
        //   animationStyleOptions={animationStyleOptions}
        //   websiteType={websiteType}
        //   setWebsiteType={setWebsiteType}
        //   websiteTypeOptions={websiteTypeOptions}
        //   emotionFeel={emotionFeel}
        //   setEmotionFeel={setEmotionFeel}
        //   emotionFeelOptions={emotionFeelOptions}
        //   userPerception={userPerception}
        //   setUserPerception={setUserPerception}
        //   userPerceptionOptions={userPerceptionOptions}
        //   transitionType={transitionType}
        //   setTransitionType={setTransitionType}
        //   transitionTypeOptions={transitionTypeOptions}
        //   emotion={emotion}
        //   setEmotion={setEmotion}
        //   emotionOptions={emotionOptions}
        //   imageUsage={imageUsage}
        //   setImageUsage={setImageUsage}
        //   imageUsageOptions={imageUsageOptions}
        // />
        // </div>
      )}
      </AnimatePresence>
      <div className={styles.textareaContainer}>
        <textarea 
          className={styles.textarea} 
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
        />
        <button 
          className={styles.button}
          onClick={handleSend}
          disabled={isLoading}
        >
          <Send />
        </button>
        <button 
          className={styles.button}
          onClick={handleRedo}
          title="Reset text and show options"
        >
          <LucideRedo2 />
        </button>
        
      </div>
    </div>
  );
};

export default index;
