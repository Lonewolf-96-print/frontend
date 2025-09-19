"use client"

import { useState } from "react"
import { Camera, VideoIcon, Smile } from "lucide-react"
import { Button } from "../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Card, CardContent } from "../components/ui/card"
import { Textarea } from "../components/ui/textarea"
import { Separator } from "../components/ui/separator"

export function PostForm({ onPostCreated }) {
  const [postContent, setPostContent] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = () => {
    if (!postContent.trim()) return

    const newPost = {
      id: Date.now().toString(),
      user: { name: "Naitik Prateek", avatar: "/placeholder.svg?height=40&width=40" },
      content: postContent,
      likes: 0,
      comments: 0,
      shares: 0,
      timestamp: "Just now",
    }

    if (onPostCreated) {
      onPostCreated(newPost)
    }

    setPostContent("")
    setIsExpanded(false)
  }

  return (
    <Card className="mb-4 bg-white">
      <CardContent className="p-4">
        <div className="flex items-center mb-3">
          <Avatar className="h-10 w-10 mr-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>KING</AvatarFallback>
          </Avatar>
          <Textarea
            placeholder="What's on your mind, Naitik?"
            className="flex-1 resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-gray-100 rounded-full px-4 py-2"
            value={postContent}
            onChange={(e) => {
              setPostContent(e.target.value)
              if (!isExpanded && e.target.value) {
                setIsExpanded(true)
              }
            }}
            onClick={() => setIsExpanded(true)}
            rows={isExpanded ? 3 : 1}
          />
        </div>

        {isExpanded && (
          <div className="mb-3">
            <Button
              className="w-full bg-red-500 hover:bg-red-600 text-white"
              onClick={handleSubmit}
              disabled={!postContent.trim()}
            >
              Post
            </Button>
          </div>
        )}

        <Separator className="my-3" />

        <div className="flex justify-between bg-gradient-to-r from-[#d1d5db] via-[#6b7280] to-[#374151]">
          <Button variant="ghost" className="flex-1 rounded-md">
            <VideoIcon className="h-5 w-5 mr-2 text-red-500" />
            <span className="text-black">Live Video</span>
          </Button>
          <Button variant="ghost" className="flex-1 rounded-md">
            <Camera className="h-5 w-5 mr-2 text-green-500" />
            <span className="text-black">Photo/Video</span>
          </Button>
          <Button variant="ghost" className="flex-1 rounded-md">
            <Smile className="h-5 w-5 mr-2 text-yellow-500" />
            <span className="text-black">Feeling/Activity</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
