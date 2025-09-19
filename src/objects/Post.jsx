"use client"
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
import { useEffect, useState } from "react";
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal } from "lucide-react"
import { Button } from "../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Card, CardContent, CardFooter, CardHeader } from "../components/ui/card"
import { Separator } from "../components/ui/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu"
import logo from "./images/feed-5.jpg"




const post = [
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
    user: { name: "Mike Johnson", avatar: "/placeholder.svg?height=40&width=40" },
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


function getRandomImage() {
  const images = [feed1, feed2, feed3, feed4, feed5, feed6, feed7, feed8, feed9, feed10, feed11, feed12, feed13]
  return images[Math.floor(Math.random() * images.length)]
}

export function Post({ id, user, content, image, likes, comments, shares, timestamp }) {
    const [showCommentInput, setShowCommentInput] = useState(false);
    const [commentText, setCommentText] = useState("");
    
    const [likeCount, setLikeCount] = useState(likes)
  const [isLiked, setIsLiked] = useState(false)
  const [isCommented,setComment] =useState(false)
  const [commentCount, setCommentCount] = useState(comments)
  const [shareCount, setShareCount] = useState(shares)
  const handleComment1 = () => {
    setShowCommentInput((prev) => !prev);  // toggle input on/off
  };
  
  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1)
    } else {
      setLikeCount(likeCount + 1)
    }
    setIsLiked(!isLiked)
  }
  const handleComment = () => {
    if (isCommented) {
      setCommentCount(commentCount - 1)
    } else {
      setCommentCount(commentCount + 1)
    }
    setComment(!isCommented)
  }

  return (
    <Card className="mb-4 bg-white">
      <CardHeader className="p-4 pb-0 flex flex-row items-start space-y-0 ">
        <Avatar className="h-10 w-10 mr-3">
          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{user.name}</h3>
              <p className="text-xs text-black">{timestamp}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Save post</DropdownMenuItem>
                <DropdownMenuItem>Hide post</DropdownMenuItem>
                <DropdownMenuItem>Report</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
    
      </CardHeader>
     
      <CardContent className="p-4">
        
        <p className="whitespace-pre-line mb-3">{content}</p>
        {image && <img src={image || "/placeholder.svg"} alt="Post content" className="w-full rounded-md" />}
        {/* {post.slice(1).map((post) =>( */}
       <img
       src={post[3].image}
       alt={post[0].user}
       className="w-full h-full object-cover"
     />
        
      
        {(likeCount > 0 || commentCount > 0 || shareCount > 0) && (
          <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
            <div className="flex items-center">
              {likeCount > 0 && (
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center mr-1">
                    <ThumbsUp className="h-3 w-3 text-white" />
                  </div>
                  <span>{likeCount}</span>
                </div>
              )}
            </div>
            <div className="flex space-x-3">
              {commentCount > 0 && <span>{commentCount} comments</span>}
              {shareCount > 0 && <span>{shareCount} shares</span>}
            </div>
          </div>
        )}
      </CardContent>

      <Separator />

      <CardFooter className="p-1 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#27272a] via-[#52525b] to-[#a1a1aa]">
  <div className="grid grid-cols-3 w-full">
    <Button variant="ghost" className="flex items-center justify-center rounded-md" onClick={handleLike}>
      <ThumbsUp className={`h-5 w-5 mr-2 ${isLiked ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
      <span className={`${isLiked ? "text-red-500" : "text-gray-500"}`}>Like</span>
    </Button>
    <Button variant="ghost" className="flex items-center justify-center rounded-md" onClick={handleComment}>
      <MessageCircle className="h-5 w-5 mr-2 text-gray-500" onClick={handleComment} />
      <span className={`${commentCount ? "text-red-500" : "text-gray-500"}`}>Comment</span>
    </Button>
    <Button variant="ghost" className="flex items-center justify-center rounded-md">
      <Share2 className="h-5 w-5 mr-2 text-gray-500" />
      <span className="text-gray-500">Share</span>
    </Button>
  </div>
</CardFooter>

 {showCommentInput && (
  <div className="px-4 py-2">
    <input
      type="text"
      value={commentText}
      onChange={(e) => setCommentText(e.target.value)}
      placeholder="Write a comment..."
      className="w-full p-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500"
    />
  </div>
)} 
</Card>
  )}
