'use client'
import React from "react";
import styles from "@/components/dropdown/style.module.scss";
import Dropdown from "@/components/dropdown";
import { X } from "lucide-react";

const DropdownSection = ({ 
  onClose,
  animationStyle,
  setAnimationStyle,
  animationStyleOptions,
  websiteType,
  setWebsiteType,
  websiteTypeOptions,
  emotionFeel,
  setEmotionFeel,
  emotionFeelOptions,
  userPerception,
  setUserPerception,
  userPerceptionOptions,
  transitionType,
  setTransitionType,
  transitionTypeOptions,
  emotion,
  setEmotion,
  emotionOptions,
  imageUsage,
  setImageUsage,
  imageUsageOptions
}) => {
  return (
    <div className={styles.dropdownSection}>
      <button 
        className={styles.cancelButton} 
        onClick={onClose}
      >
        <X size={18} />
      </button>
      <Dropdown 
        label="Animation Style" 
        value={animationStyle} 
        options={animationStyleOptions} 
        onChange={setAnimationStyle} 
      />
      <Dropdown 
        label="Website Type" 
        value={websiteType} 
        options={websiteTypeOptions} 
        onChange={setWebsiteType} 
      />
      <Dropdown 
        label="Emotion Feel" 
        value={emotionFeel} 
        options={emotionFeelOptions} 
        onChange={setEmotionFeel} 
      />
      <Dropdown 
        label="User Perception" 
        value={userPerception} 
        options={userPerceptionOptions} 
        onChange={setUserPerception} 
      />
      <Dropdown 
        label="Transition Type" 
        value={transitionType} 
        options={transitionTypeOptions} 
        onChange={setTransitionType} 
      />
      <Dropdown 
        label="Emotion" 
        value={emotion} 
        options={emotionOptions} 
        onChange={setEmotion} 
      />
      <Dropdown 
        label="Image Usage" 
        value={imageUsage} 
        options={imageUsageOptions} 
        onChange={setImageUsage} 
      />
    </div>
  );
};

export default DropdownSection;
