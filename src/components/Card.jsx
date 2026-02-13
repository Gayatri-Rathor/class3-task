import React from 'react'
import { Card1 } from "./Card1";


export const Card = (props) => {
  return (
    <div className='h-100 bg-white p-4 rounded-2xl w-70 relative '>
         <Card1 />
       {props.index === 0 ? (
        <>
        <button className='bg-gray-300 absolute top-5 right-5 rounded-4xl text-black text-xl pl-3 pr-3'>Follow +</button>
        <img src={props.image}
        className='h-25 w-25 rounded-full object-cover object-center absolute top-16 left-6 border-3 border-white '/>
        <h2 className='font-black text-black font-semibold font-sans text-lg  ml-4 mt-14'>{props.username}</h2>
        <p className='font-black font-light font-normal text-black font-sans text-sm ml-4 mt-1 '>{props.description}</p>

        <div className='h-22 w-70 flex align-middle  justify-between absolute bottom-5 right-0  bg-white rounded-b-4xl '>

           <div className='h-26 w-23 flex flex-col items-center  justify-center  pt-3 bg-gray-100 border border-white shadow-gray-500  rounded-b-xl  '>
          <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.likescount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm ' >Likes</h1>
          <h2 className='font-black font-light font-normal text-black font-sans text-2xl mt-6'><i  class="ri-instagram-line"></i></h2>
          </div>

          <div className='h-26 w-23 flex flex-col items-center  justify-center  pt-3 bg-gray-100 border border-white shadow-gray-400 rounded-b-xl   '>
            <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.postscount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm '>Posts</h1>
          <h2 className='font-black font-light font-normal text-black font-sans text-2xl mt-6'><i class="ri-threads-line"></i></h2>
          </div>

          <div className='h-26 w-23 flex  flex-col items-center  justify-center pt-3 bg-gray-100  border border-white shadow-gray-400 rounded-b-xl  '>
         <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.viewscount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm '>Views</h1>
          <h2 className='font-black font-light font-normal text-black font-sans text-2xl mt-6'><i class="ri-twitter-x-line"></i></h2>
          </div>
        </div>

        
        </>
      ) : (
        <>
        <button className= 'bg-gray-300 absolute top-5 right-5  h-10 w-10 rounded-full text-black font-semibold text-lg '>+</button>
          <img src={props.image}
        className='h-25 w-25 rounded-full object-cover absolute top-16 left-22 border-t-4  border-amber-500 border-b-4 border-b-white p-1 '  />
        <h2 className='font-black text-black font-semibold text-center font-sans text-lg mt-14  '>{props.username}</h2>
        <p className='font-black font-normal font-light  text-black font-sans text-sm  text-center mt-1 '>{props.description}</p>

        <div className='h-18 w-68 flex items-center justify-center  absolute bottom-9  bg-gray-100 right-1 rounded-2xl  border-gray-500  shadow-lg'>
          
          <div className='h-26 w-22 flex flex-col items-center  justify-center  p-1 '>
          <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.likescount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm ' >Likes</h1></div>


          <div className='h-26 w-22 flex flex-col items-center  justify-center  p-1   '>
          <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.postscount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm ' >Posts</h1></div>


          <div className='h-26 w-22 flex flex-col items-center  justify-center  p-1   '>
          <h2 className='font-black text-black font-semibold font-sans text-sm'>{props.viewscount}</h2>
          <h1 className='font-black font-light font-normal text-black font-sans text-sm ' >Views</h1></div>

        </div>
        <div className='h-8 w-68 flex items-center  justify-center  absolute bottom-0.5 right-0 bg-white '>

          <h2 className='font-black font-light font-normal text-black font-sans text-2xl'><i  class="ri-instagram-line"></i></h2>
          <h2 className='font-black font-light font-normal text-black font-sans text-2xl'><i class="ri-threads-line"></i></h2>
          <h2 className='font-black font-light font-normal text-black font-sans text-2xl'><i class="ri-twitter-x-line"></i></h2>
        </div>
        </>
      )}
    </div>
  )
}
export default Card

