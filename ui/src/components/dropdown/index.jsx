'use client'
import React from "react";
import styles from "@/components/dropdown/style.module.scss";
// import {motion} from "framer-motion";
// import {slide} from "@/components/dropdown/anim";
// import {Curve} from "@/components/curve/index";

const Dropdown = ({ label, value, options, onChange }) => (
  <div className={styles.dropdownContainer}>
    <label className={styles.dropdownLabel}>{label}:</label>
    <select 
      className={styles.dropdown} 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

export default Dropdown;
