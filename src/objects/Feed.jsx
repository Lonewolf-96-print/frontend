"use client"

import { useState } from "react"
import { Link, VideoIcon } from "lucide-react"
import { PostForm } from "./PostForm"
import { Post } from "./Post"
import { Stories } from "./Stories"
import { Card } from "../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"


const initialPosts= [
  {
    id: "1",
    user: { name: "Jane Smith", avatar: "/placeholder.svg?height=40&width=40" },
    content: "Just had an amazing day at the beach! The weather was perfect and the sunset was breathtaking. 🏖️☀️",
    image: "/placeholder.svg?height=400&width=600&text=Beach+Day",
    likes: 42,
    comments: 5,
    shares: 2,
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    user: { name: "Mike Johnson", avatar: "/placeholder.svg?height=40&width=40" },
    content: "Check out this delicious meal I cooked! Finally mastered my grandmother's recipe. 🍝",
    image: "/placeholder.svg?height=400&width=600&text=Homemade+Pasta",
    likes: 23,
    comments: 8,
    shares: 1,
    timestamp: "5 hours ago",
  },
  {
    id: "3",
    user: { name: "Emily Chen", avatar: "/placeholder.svg?height=40&width=40" },
    content:
      "Hiking adventures in the Rockies! The views were absolutely breathtaking. Can't wait to go back next summer. 🏞️",
    image: "/placeholder.svg?height=400&width=600&text=Mountain+View",
    likes: 58,
    comments: 12,
    shares: 6,
    timestamp: "1 day ago",
  },
  {
    id: "4",
    user: { name: "Carlos Rivera", avatar: "/placeholder.svg?height=40&width=40" },
    content: "Late night coding session. Building something exciting! 💻☕",
    likes: 31,
    comments: 3,
    shares: 0,
    timestamp: "3 hours ago",
  },
  {
    id: "5",
    user: { name: "Sophia Lee", avatar: "/placeholder.svg?height=40&width=40" },
    content: "My new painting is finally done! What do you think? 🎨✨",
    image: "/placeholder.svg?height=400&width=600&text=Artwork",
    likes: 67,
    comments: 10,
    shares: 4,
    timestamp: "6 hours ago",
  },
]

export function Feed() {
  const [posts, setPosts] = useState(initialPosts)

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts])
  }

  return (
    <div className="max-w-xl mx-auto py-4 px-4">
      <Stories />
      <PostForm onPostCreated={handlePostCreated} />

      <Card className="p-3 mb-4 bg-white">
        <h3 className="font-medium text-sm mb-2">Create Room</h3>
        <div className="flex overflow-x-auto pb-2">
          <button className="flex items-center px-3 py-1 border border-blue-300 text-blue-500 rounded-full mr-2 whitespace-nowrap">
            <VideoIcon className="h-4 w-4 mr-2" />
            <span>Create Room</span>
          </button>
          <Avatar className="h-8 w-8 border-2 border-white -ml-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>JS</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8 border-2 border-white -ml-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8 border-2 border-white -ml-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>EC</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8 border-2 border-white -ml-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>CR</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8 border-2 border-white -ml-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>SL</AvatarFallback>
          </Avatar>
        </div>
      </Card>

      {posts.map((post) => (
        <Post key={post.id} {...post} />
      ))}
   </div>
   
   
    
   
  )
}
