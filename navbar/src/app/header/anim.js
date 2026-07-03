const transition={
    duration:1,
    ease:[0.76, 0, 0.24, 1]
}

export const opacity={
    initial:{
        opacity:0
    },
    open:{
        opacity:1,
        transition:{
            duration:0.35,
        }
    },
    closed:{
        opacity:0,
        transition:{
            duration:0.35,
        }
    }
}
export const height={
    initial:{
        height:0
    },
    enter:{
        height:"auto",
        transition,
    },
    exit:{
        height:0,
        transition,
    }
}


export const translate={
    initial:{
        opacity:0,
        y:"100%"
    },
    enter: (i)=>({
        opacity:1,
        y:"0%",
        transition:{...transition,delay:i[0]},
    }),
    exit: (i)=>({
        opacity:0,
        y:"100%",
        transition:{duration:0.7,
            ease:[0.76, 0, 0.24, 1],delay:i[1]},
    }),
}

export const blur={
    initial:{
        opacity:1,
       filter:"blur(0px)",
    },
    open:{
        opacity:0.6,
        filter:"blur(4px)",
        transition:{
            duration:0.3,
        }
    },
    closed:{
        opacity:1,
        filter:"blur(0px)",
        transition:{
            duration:0.3,
        }
    }
}


export const background={
    initial:{
        height:"0vh",
    },
    open:{
        height:"100vh",
        transition,
    },
    closed:{
        height:"0vh",
        transition,
    }
}