import React from "react";

const content = () => {
  return (
    <div className="h-full relative w-full bg-gray-500 flex flex-col justify-between">
      <div className=" h-[20vh] w-[50vw] flex  mt-5 ml-5"> 
        <div className=" text-gray-300 flex flex-col items-center justify-center p-5">
          <h1>Titles</h1>
          <p>summa</p>
          <p>summa</p>
          <p>summa</p>
          <p>summa</p>
        </div>
        <div className=" text-gray-300 flex flex-col items-center justify-center p-5">
          <h1>Titles2</h1>
          <p>summa1</p>
          <p>summa1</p>
          <p>summa1</p>
          <p>summa1</p>
        </div>
      </div>
      <div className="w-full h-[20vh] bg-gray-500 ml-5">
        <h1 className=" text-8xl font-bold ">
            Sticky Footer
        </h1>
      </div>
    </div>
  );
};

export default content;
