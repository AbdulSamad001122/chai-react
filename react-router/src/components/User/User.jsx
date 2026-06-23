import React from 'react'
import { useParams } from "react-router-dom"

const User = () => {
    const { userId } = useParams()
    return (
        <div className='text-2xl text-black'>User : {userId} </div>
    )
}

export default User