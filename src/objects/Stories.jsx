import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Plus, Scroll } from "lucide-react"
import { ScrollArea, ScrollBar } from "../components/ui/scroll-area"
import feed1 from "./images/feed-1.jpg"
import feed2 from "./images/feed-4.jpg"
import feed3 from "./images/feed-5.jpg"
import feed4 from "./images/feed-6.jpg"
import feed5 from "./images/feed-7.jpg"
import feed6 from "./images/profile-1.jpg"
import feed7 from "./images/profile-14.jpg"
import feed8 from "./images/feed-1.jpg"
import feed9 from "./images/profile-17.jpg"
import feed10 from "./images/feed-3.jpg"
import feed11 from "./images/feed-3.jpg"
import feed12 from "./images/feed-3.jpg"
import feed13 from "./images/feed-3.jpg"
import { useState } from "react"


const stories = [
  {
    id: "1",
    user: { name: "Your Story", avatar: "/placeholder.svg?height=40&width=40" },
    image: feed1,
  },
   {
    id: "2",
    user: { name: "Jane Smith", avatar: "/placeholder.svg?height=40&width=40" },
    image: feed2,
  },
  {
    id: "3",
    user: { name: "Mike Johnson", avatar: "/placeholder.svg?height=0&width=60" },
    image: feed3,
  },
  {
    id: "4",
    user: { name: "Sarah Williams", avatar: "/placeholder.svg?height=40&width=40" },
    image:feed4,
  },
  {
    id: "5",
    user: { name: "David Brown", avatar: "/placeholder.svg?height=40&width=40" },
    image:feed5,
  },
  {
    id: "6",
    user: { name: "Emily Davis", avatar: "/placeholder.svg?height=40&width=40" },
    image:feed7,
  },
  {
    id: "7",
    user: { name: "Alex Wilson", avatar: "/placeholder.svg?height=40&width=40" },
    image: feed8,
  },
  {
    id: "8",
    user: { name: "Olivia Taylor", avatar: "/placeholder.svg?height=40&width=40" },
    image: feed9,
  },
]
export function Stories() {
  const [value,setValue] =useState('hello')
  return (
    <div className="mb-4">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex space-x-2 p-1">
          {/* Create story card */}
          <div className="relative w-[110px] h-[200px] rounded-lg overflow-hidden shadow-md flex-shrink-0 bg-white">
            <div className="h-2/3 bg-gray-100 flex items-center justify-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Your Story" />
                <AvatarFallback>NP</AvatarFallback>
              </Avatar>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-white p-2 flex flex-col items-center justify-center">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-4 border-white">
                <Plus className="h-5 w-5 text-black" />
                {/* <div className ="text-2xl absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                <input 
                type = "text"
                placeholder ="add something"
                value ={value}
                onChange={(e) =>{setValue(e.target.value)}}/>
</div> */}
              </div>
              <p className="text-xs font-medium mt-2">Create Story</p>
            </div>
          </div>

          {/* Story cards */}
          {stories.slice(1).map((story) => (
            <div
              key ={story.id}
              className="relative w-[110px] h-[200px] rounded-lg overflow-hidden shadow-md flex-shrink-0"
            >
              <img
                src={story.image||"/placeholder.svg"}
                alt={story.user.name}
                className="w-full h-full object-cover"
              />
              {/* <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/0 via-black/0 to-black/60" /> */}
              {/* <div className="absolute top-2 left-2"> */}
                 <Avatar className="h-9 w-9 border-4 border-red-500">
                  <AvatarImage src={story.user.avatar || "/placeholder.svg"} alt={story.user.name} />
                  <AvatarFallback>{story.user.name.charAt(0)}</AvatarFallback>
                </Avatar> 
              {/* </div> */}
              {/* <div className="absolute bottom-2 left-2 right-2"> */}
                <p className="text-white text-xs font-medium">{story.user.name}</p>
              {/* </div> */}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
         
         <ScrollBar orientation="vertical"/>
      </ScrollArea>
    </div>
   
    
      
      
      
      
      
      
  )
}
