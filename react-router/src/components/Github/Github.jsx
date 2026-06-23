import React, { useEffect, useState } from 'react'
import { useLoaderData } from "react-router-dom"


const Github = () => {

    const data = useLoaderData()

    // useEffect(() => {
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //         .then(res => res.json())
    //         .then(data => { console.log(data); setData(data) })
    // })

    return (
        <>
            <div className='text-2xl text-black'>Github followers : {data.followers} </div>
            <img src={data.avatar_url} alt="Git Picture" width={300} />
        </>
    )
}

export default Github

export const githubInfoLoader = async () => {

    const response = await fetch('https://api.github.com/users/hiteshchoudhary')

    return response.json()
}
