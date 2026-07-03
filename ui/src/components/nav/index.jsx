import styles from "@/components/nav/style.module.scss"
import Link from "@/components/nav/link/index"
import {menuSlide} from "@/components/anim"
import { motion } from "framer-motion"
import Curve from "@/components/nav/curve/index"
import { useState } from "react"
import DropdownSection from "@/components/dropdown/DropdownSection"

const index = () => {
    // Define options for each dropdown
    const animationStyleOptions = ["fade", "slide", "zoom", "bounce", "flip"];
    const websiteTypeOptions = ["landing page", "e-commerce", "portfolio", "blog", "corporate"];
    const userPerceptionOptions = ["smooth", "crisp", "fluid", "responsive", "intuitive"];
    const emotionOptions = ["happy", "excited", "inspired", "confident", "relaxed"];
    const transitionTypeOptions = ["fade", "slide", "dissolve", "wipe", "reveal"];
    const emotionFeelOptions = ["happy", "calm", "energetic", "professional", "playful"];
    const imageUsageOptions = ["images", "svg", "icons"];

    // Set initial state for each variable
    const [animationStyle, setAnimationStyle] = useState("fade");
    const [websiteType, setWebsiteType] = useState("landing page");
    const [emotionFeel, setEmotionFeel] = useState("happy");
    const [userPerception, setUserPerception] = useState("smooth");
    const [transitionType, setTransitionType] = useState("fade");
    const [emotion, setEmotion] = useState("happy");
    const [imageUsage, setImageUsage] = useState("images");
    const [showDropdowns, setShowDropdowns] = useState(true);

    const navItems = [
        {title:"Home",href:"/"},
        {title:"Work",href:"/work"},
        {title:"About",href:"/about"},
        {title:"Contact",href:"/contact"},
    ];


  return (
    <motion.div className={styles.menu}
    variants={menuSlide}
    initial="initial"
    animate="enter"
    exit="exit">
        <div className={styles.body}>
            <div className={styles.nav}>
                <div className={styles.header}>
                    <p>Navigation</p>
                </div>
                    {/* {
                        navItems.map((item,index)=>
                        {
                            return <Link key={index} data={{...item,index}}/>
                        }
                        )
                    } */}

            </div>
                    <div className={styles.dropdownWrapper}>
                      <DropdownSection 
                        onClose={() => setShowDropdowns(false)}
                        animationStyle={animationStyle}
                        setAnimationStyle={setAnimationStyle}
                        animationStyleOptions={animationStyleOptions}
                        websiteType={websiteType}
                        setWebsiteType={setWebsiteType}
                        websiteTypeOptions={websiteTypeOptions}
                        emotionFeel={emotionFeel}
                        setEmotionFeel={setEmotionFeel}
                        emotionFeelOptions={emotionFeelOptions}
                        userPerception={userPerception}
                        setUserPerception={setUserPerception}
                        userPerceptionOptions={userPerceptionOptions}
                        transitionType={transitionType}
                        setTransitionType={setTransitionType}
                        transitionTypeOptions={transitionTypeOptions}
                        emotion={emotion}
                        setEmotion={setEmotion}
                        emotionOptions={emotionOptions}
                        imageUsage={imageUsage}
                        setImageUsage={setImageUsage}
                        imageUsageOptions={imageUsageOptions}
                      />
                    </div>
            <div className={styles.footer}>
                    
            </div>

        </div>
        <Curve/>
    </motion.div>
  )
}

export default index