import Picture from "../../public/images/img2.png"
import styles from "@/app/page.module.scss";
import DefaultBlur from "@/components/static/defaultBlur"
import StaticPlaceholderBlur from "@/components/static/placeholder/blur"
import StaticPlaceholderColor from "@/components/static/placeholder/color"
import DynamicPlaceholderBlur from "@/components/dynamic/blur"
import DynamicPlaceholderColor from "@/components/dynamic/color"
import CustomOpacity from "@/components/custom/opacity"
import CustomSlide from "@/components/custom/slide"


export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.section}>
        <h1>Static import</h1>
        <div className={styles.images}>
          <DefaultBlur src={Picture} />
        </div>
      </div>
      
      
      <div className={styles.section}>
        <h1>Static import with placeholder</h1>
        <div className={styles.images}>
          <StaticPlaceholderBlur src={'/images/img2.png'} />
          <StaticPlaceholderColor src={'/images/img2.png'} />
        </div>
      </div>
      
      <div className={styles.section}>
        <h1>Dynamic import with placeholder</h1>
        <div className={styles.images}>
          <DynamicPlaceholderBlur src={'https://images.unsplash.com/photo-1671436330188-0bfb33687b7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8OXw5Njg4NDczOXx8ZW58MHx8fHx8'} />
          <DynamicPlaceholderColor src={'https://images.unsplash.com/photo-1671436330188-0bfb33687b7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8OXw5Njg4NDczOXx8ZW58MHx8fHx8'} />
        </div>
      </div>
      
      
      <div className={styles.section}>
        <h1>Dynamic Opacity</h1>
        <div className={styles.images}>
          <CustomOpacity src={'https://images.unsplash.com/photo-1671436330188-0bfb33687b7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8OXw5Njg4NDczOXx8ZW58MHx8fHx8'} />
          <CustomSlide src={'https://images.unsplash.com/photo-1671436330188-0bfb33687b7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8OXw5Njg4NDczOXx8ZW58MHx8fHx8'} />
        </div>
      </div>
     
 
    </main>
  );
}
