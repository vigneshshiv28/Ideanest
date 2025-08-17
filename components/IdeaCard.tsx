"use client"

import { ArrowBigUp } from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Idea } from "@/types/ideas"

interface IdeaCardProps {
  idea: Idea
  handleUpvote: (ideaId: string) => void
  onIdeaClick: (ideaID: string) => void
}

export function IdeaCard({ idea, handleUpvote, onIdeaClick }: IdeaCardProps) {
  return (
    <Card className="flex flex-row items-start border-2 bg-white dark:bg-black rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-3">
      <div
        className="flex-1 cursor-pointer"
        onClick={() => onIdeaClick(idea.id)}
      >
        <CardHeader className="p-0">
          <CardTitle className="text-lg text-chart-1 font-semibold hover:text-chart-5 transition-colors duration-300">
            {idea.title}
          </CardTitle>
          <CardDescription className="text-sm text-chart-1/80">
            Posted by {idea.author} • {idea.timeAgo}
          </CardDescription>
        </CardHeader>
      </div>
      <div className="flex items-center justify-start w-10 mr-3">
        <ArrowBigUp
          onClick={(e) => {
            e.stopPropagation()
            handleUpvote(idea.id)
          }}
          className={`w-5 h-5 cursor-pointer transition-all duration-300 ${
            idea.isUpvoted ? "fill-chart-1 text-chart-1" : "text-chart-1 hover:scale-110"
          }`}
        />
        <span
          className={`text-sm font-medium my-1 transition-all duration-300 ${
            idea.isUpvoted ? "font-bold text-chart-1" : "text-chart-1"
          }`}
        >
          {idea.upvotes}
        </span>
     
      </div>
    </Card>
  )
}
