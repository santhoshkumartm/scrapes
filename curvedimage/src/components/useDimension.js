import { useState, useEffect } from "react"

const useDimension = () => {
    const [dimension, setDimension] = useState({
        height: 0,
        width: 0,
    })

    const handleResize = () => {
        setDimension({
            height: window.innerHeight,
            width: window.innerWidth
        })
    }
    useEffect(() => {
        handleResize();
        window.addEventListener('resize', handleResize)
        return (() => {
            window.removeEventListener('resize', handleResize)
        })
    }, [])
    return dimension;
}

export default useDimension;