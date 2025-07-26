"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Heart, MessageCircle, Code, Calendar, Lightbulb, Send, Rocket } from "lucide-react"

// Mock data for the idea
const ideaData = {
  id: 1,
  title: "AI-Powered Plant Care Assistant",
  description: `Imagine having a personal plant care expert in your pocket! This app would use AI to identify plant diseases from photos, provide personalized care recommendations, and send gentle reminders for watering and fertilizing.

Key features I envision:
• Photo-based plant disease detection using computer vision
• Personalized care schedules based on plant type and environment
• Community forum for plant enthusiasts to share tips
• Integration with smart home devices for automated care
• Plant health tracking and growth progress photos

This would be perfect for both beginners who kill every plant they touch (like me 😅) and experienced gardeners who want to optimize their care routines. The AI could learn from user feedback and improve its recommendations over time.

I think this could really help people develop green thumbs and create more sustainable, plant-filled homes!`,
  tags: ["AI", "Mobile", "Plants", "Computer Vision", "IoT"],
  upvotes: 42,
  author: "GreenThumb",
  authorAvatar: "/placeholder.svg?height=40&width=40",
  timeAgo: "2 hours ago",
  comments: [
    {
      id: 1,
      author: "PlantMom",
      avatar: "/placeholder.svg?height=32&width=32",
      content:
        "This is exactly what I need! I've killed so many plants because I forget to water them or don't notice diseases early enough.",
      timeAgo: "1 hour ago",
    },
    {
      id: 2,
      author: "DevGardener",
      avatar: "/placeholder.svg?height=32&width=32",
      content:
        "Love this idea! I'm actually working on something similar. Would be happy to collaborate. The computer vision part is really interesting.",
      timeAgo: "45 minutes ago",
    },
    {
      id: 3,
      author: "TechEnthusiast",
      avatar: "/placeholder.svg?height=32&width=32",
      content:
        "The IoT integration possibilities are endless! Imagine connecting to moisture sensors, grow lights, and automatic watering systems.",
      timeAgo: "30 minutes ago",
    },
  ],
}

export default function IdeaDetailPage() {
  const [isUpvoted, setIsUpvoted] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [showBuildModal, setShowBuildModal] = useState(false)

  const handleUpvote = () => {
    setIsUpvoted(!isUpvoted)
  }

  const handleComment = () => {
    if (newComment.trim()) {
      // In a real app, you'd add the comment to the database
      setNewComment("")
      alert("Comment added! 💬")
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="border-b border-orange-200 bg-cream-50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-amber-700 hover:text-orange-600 hover:bg-orange-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Ideas
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-400 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-cream-50" />
              </div>
              <span className="font-medium text-amber-900">Idea Details</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Main Idea Card */}
          <Card className="border-orange-200 bg-cream-50 rounded-2xl shadow-lg mb-8">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-amber-900 mb-3">{ideaData.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-amber-600">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={ideaData.authorAvatar || "/placeholder.svg"} />
                        <AvatarFallback>GT</AvatarFallback>
                      </Avatar>
                      <span>by {ideaData.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{ideaData.timeAgo}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleUpvote}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200 ${
                      isUpvoted
                        ? "bg-pink-100 text-pink-600"
                        : "hover:bg-orange-50 text-amber-600 hover:text-orange-600"
                    }`}
                  >
                    <Heart className={`w-6 h-6 transition-all duration-200 ${isUpvoted ? "fill-current" : ""}`} />
                    <span className="text-sm font-medium">{ideaData.upvotes + (isUpvoted ? 1 : 0)}</span>
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray max-w-none mb-6">
                <p className="text-amber-800 leading-relaxed whitespace-pre-line">{ideaData.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {ideaData.tags.map((tag) => (
                  <Badge key={tag} className="bg-orange-100 text-orange-700 border-orange-200 rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-orange-200">
                <Button
                  onClick={() => setShowBuildModal(true)}
                  className="bg-green-500 hover:bg-green-600 text-cream-50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
                >
                  <Rocket className="w-4 h-4 mr-2" />
                  I'll Build This!
                </Button>
                <div className="flex items-center gap-2 text-sm text-amber-600">
                  <MessageCircle className="w-4 h-4" />
                  <span>{ideaData.comments.length} comments</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments Section */}
          <Card className="border-orange-200 bg-cream-50 rounded-2xl shadow-lg">
            <CardHeader>
              <h3 className="text-xl font-semibold text-amber-900 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-orange-500" />
                Community Discussion
              </h3>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Add Comment */}
              <div className="space-y-3">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts, suggestions, or offer to help build this idea..."
                  className="rounded-xl border-orange-200 focus:border-orange-400 focus:ring-orange-200 resize-none bg-cream-50"
                  rows={3}
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleComment}
                    disabled={!newComment.trim()}
                    className="bg-orange-400 hover:bg-orange-500 text-cream-50 rounded-full"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Post Comment
                  </Button>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {ideaData.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3 p-4 bg-orange-50 rounded-xl">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{comment.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-amber-900">{comment.author}</span>
                        <span className="text-xs text-amber-600">{comment.timeAgo}</span>
                      </div>
                      <p className="text-amber-800 text-sm">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Build Modal */}
      {showBuildModal && (
        <div className="fixed inset-0 bg-amber-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-cream-50 rounded-2xl shadow-2xl">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900">Ready to Build?</h3>
              <p className="text-amber-700">That's amazing! Let the community know you're taking on this project.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-medium text-green-800 mb-2">What happens next:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Your commitment will be visible to everyone</li>
                  <li>• The idea author will be notified</li>
                  <li>• Community can follow your progress</li>
                  <li>• You can share updates and ask for help</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowBuildModal(false)}
                  className="flex-1 rounded-xl border-amber-200"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowBuildModal(false)
                    alert(
                      "Awesome! You're now committed to building this idea. The community is excited to see what you create! 🚀",
                    )
                  }}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-cream-50 rounded-xl"
                >
                  <Code className="w-4 h-4 mr-2" />
                  Let's Build!
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
