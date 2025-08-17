"use client"

import type React from "react"
import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowBigUp, User, X, Calendar } from "lucide-react"
import { useIdeaStore } from "@/stores/useIdeaStores"

interface IdeaDetailsModalProps {
  ideaID: string | null
  isOpen: boolean
  onClose: () => void
  handleUpvote: (ideaId: string) => void
}

export function IdeaDetailsModal({ ideaID, isOpen, onClose, handleUpvote }: IdeaDetailsModalProps) {

  const { homeIdeas,trendingIdeas } = useIdeaStore()
  const currentIdea = homeIdeas.find(idea => idea.id === ideaID) || trendingIdeas.find(idea => idea.id === ideaID);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen || !currentIdea) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in-0">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 bg-white dark:bg-black rounded-2xl shadow-lg animate-in fade-in-0 zoom-in-95">
        <CardHeader className="flex flex-row items-start justify-between gap-4 p-4 ">
          <div className="flex-1">
            <CardTitle className="text-2xl font-bold text-chart-1">
              {currentIdea.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-4 mt-2 text-sm text-chart-1/80">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{currentIdea.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{currentIdea.timeAgo}</span>
              </div>
            </CardDescription>
          </div>

          <Button variant="ghost" size="sm" onClick={onClose} className="p-2 hover:bg-muted rounded-full">
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6 p-4">
          <div>
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {currentIdea.description}
            </p>
          </div>

          
        <div className="flex items-center justify-between pt-4 ">
            <div className="flex items-center justify-start w-10 mr-3">
                <ArrowBigUp
                onClick={(e) => {
                    e.stopPropagation()
                    handleUpvote(currentIdea.id)
                }}
                className={`w-5 h-5 cursor-pointer transition-all duration-300 ${
                    currentIdea.isUpvoted ? "fill-chart-1 text-chart-1" : "text-chart-1 hover:scale-110"
                }`}
                />
                <span
                className={`text-sm font-medium my-1 transition-all duration-300 ${
                    currentIdea.isUpvoted ? "font-bold text-chart-1" : "text-chart-1"
                }`}
                >
                {currentIdea.upvotes}
                </span>
            
            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  )
}
