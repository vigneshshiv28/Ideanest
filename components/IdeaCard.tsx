"use client"

import {
  Card,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"
import { Idea } from "@/types/ideas";
import { Heart } from "lucide-react";
import Link from "next/link";

interface IdeaCardProps {
  idea: Idea;
  upvotedIdeas: string[];
  handleUpvote: (ideaId: string) => void;
}

export function IdeaCard({ idea,upvotedIdeas,handleUpvote }: IdeaCardProps){
 
  return (
    <Card
      key={idea.id}
      className="group hover:shadow-lg transition-all duration-300 border-orange-200 hover:border-orange-300 bg-cream-50 rounded-2xl"
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link href={`/idea/${idea.id}`}>
              <h3 className="font-semibold text-lg text-amber-900 group-hover:text-orange-600 transition-colors duration-200 cursor-pointer mb-2">
                {idea.title}
              </h3>
            </Link>
            <p className="text-amber-700 text-sm leading-relaxed mb-3">{idea.description}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {idea.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-xs border-orange-200 text-orange-600 bg-orange-50 rounded-full"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-amber-600">
                by {idea.author} • {idea.timeAgo}
              </p>
              <button
                onClick={() => handleUpvote(idea.id)}
                className={`flex items-center gap-2 px-3 py-1 rounded-full transition-all duration-200 ${
                  upvotedIdeas.includes(idea.id)
                    ? "bg-pink-100 text-pink-600"
                    : "hover:bg-orange-50 text-amber-600 hover:text-orange-600"
                }`}
              >
                <Heart
                  className={`w-4 h-4 transition-all duration-200 ${
                    upvotedIdeas.includes(idea.id) ? "fill-current" : ""
                  }`}
                />
                <span className="text-sm font-medium">
                  {idea.upvotes + (upvotedIdeas.includes(idea.id) ? 1 : 0)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}
