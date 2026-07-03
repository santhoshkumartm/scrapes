'use client'
import Workspace from "@/components/workspace/index";
import { useState,useRef } from "react";

export default function Home() {
  const[clicked,setClicked]=useState(false)
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);
  

  const handleFile = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(URL.createObjectURL(e.target.files[0]));
    } else {
      console.log('No file selected');
    }
  };
  const handleClick=()=>{
    setClicked(true)
    inputRef.current.click();
  }
  return (
    <main className=" flex h-screen flex-col items-center justify-center">
      <input className="hidden" type="file" ref={inputRef} onChange={(e) =>handleFile(e)} />
      <button className="p-3 bg-[#252525] text-white rounded-sm" onClick={handleClick}>select File</button>
      {clicked && <Workspace file={file}  />}
    </main>
  );
}
