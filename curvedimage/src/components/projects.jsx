import React from 'react'
import {data} from '@/components/data'
const projects = ({setActiveProject}) => {
  return (
    <div className='relative'>
        <ul className='border-b' onMouseLeave={() => {setActiveProject(null)}}>
            {
                data.map((project,i) => (
                    <li onMouseOver={()=>setActiveProject(i)} className=' h-[100px] border-t-2 flex flex-col  justify-center'  key={i}>
                        <p className=' text-[3vw] p-5'>{project.title}</p>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default projects