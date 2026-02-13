import React from 'react'
import { Card } from "./components/Card";


export const App = () => {
  const users = [
  {
    username: "Noah Thompson",
    description: "Product Designer who focuses on simplicity and usability",
    likescount: 1240,
    image: "https://i.pinimg.com/736x/95/39/3c/95393c7db8f70a1c7308f67c240ba99e.jpg",
    postscount: 58,
    follow: true,
    viewscount: 9800
  },
  {
    username: "Noah Thompson",
    description: "Product Designer who focuses on simplicity and usability",
    likescount: 860,
    image: "https://i.pinimg.com/736x/95/39/3c/95393c7db8f70a1c7308f67c240ba99e.jpg",
    postscount: 34,
    follow: false,
    viewscount: 5400
  }                         
];

  return (
    <div className=' h-screen w-screen text-2xl text-amber-800 p-25 bg-gray-200 rounded-2xl
    flex justify-center gap-20 '>
      {users.map(function(elem,index){
        return <Card 
           key={index}
          image={elem.image}
           username={elem.username}
           description={elem.description}
           likescount={elem.likescount}
           postscount={elem.postscount}
           viewscount={elem.viewscount}
          index={index}
           />

      })}
    </div>
    
  
   
  )
  
  
}
export default App
