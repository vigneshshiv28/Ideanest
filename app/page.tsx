"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { IdeaCard } from "@/components/IdeaCard"
import { Heart, Search, Plus, Lightbulb, Github } from "lucide-react"


const mockIdeas = [
  {
    id: "1",
    title: "AI-Powered Plant Care Assistant",
    description:
      "An app that identifies plant diseases from photos and provides care recommendations. Perfect for beginners who struggle with plant care and experienced gardeners looking to optimize their routines.",
    tags: ["AI", "Mobile", "Plants"],
    upvotes: 42,
    author: "GreenThumb",
    timeAgo: "2 hours ago",
  },
  {
    id: "2",
    title: "Local Community Skill Exchange",
    description:
      "Platform where neighbors can trade skills - cooking lessons for guitar lessons, etc. Build stronger communities through skill sharing and local connections.",
    tags: ["Community", "Web", "Social"],
    upvotes: 38,
    author: "CommunityBuilder",
    timeAgo: "5 hours ago",
  },
  {
    id: "3",
    title: "Mindful Breathing Companion",
    description:
      "A gentle app that reminds you to breathe mindfully throughout the day with customizable notifications and breathing exercises.",
    tags: ["Wellness", "Mobile", "Mindfulness"],
    upvotes: 35,
    author: "ZenDev",
    timeAgo: "1 day ago",
  },
  {
    id: "4",
    title: "Recipe Ingredient Optimizer",
    description:
      "Tool that suggests recipe modifications based on ingredients you already have, reducing food waste and saving money.",
    tags: ["Food", "Web", "Utility"],
    upvotes: 29,
    author: "FoodieHacker",
    timeAgo: "2 days ago",
  },
  {
    id: "5",
    title: "Senior-Friendly Video Calling",
    description:
      "Simple, large-button video calling app designed specifically for elderly users with easy-to-use interface.",
    tags: ["Accessibility", "Mobile", "Family"],
    upvotes: 27,
    author: "TechForAll",
    timeAgo: "3 days ago",
  },
  {
    id: "6",
    title: "Micro-Learning Language Cards",
    description:
      "Bite-sized language learning through beautiful, interactive flashcards with spaced repetition algorithms.",
    tags: ["Education", "Language", "Mobile"],
    upvotes: 24,
    author: "PolyglotDreamer",
    timeAgo: "4 days ago",
  },
]

const allTags = [
  "AI",
  "Mobile",
  "Plants",
  "Community",
  "Web",
  "Social",
  "Wellness",
  "Mindfulness",
  "Food",
  "Utility",
  "Accessibility",
  "Family",
  "Education",
  "Language",
]

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [upvotedIdeas, setUpvotedIdeas] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("Home")

  const handleUpvote = (ideaId: string) => {
    if (upvotedIdeas.includes(ideaId)) {
      setUpvotedIdeas(upvotedIdeas.filter((id) => id !== ideaId))
    } else {
      setUpvotedIdeas([...upvotedIdeas, ideaId])
    }
  }

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const filteredIdeas = mockIdeas.filter((idea) => {
    const matchesSearch =
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => idea.tags.includes(tag))
    return matchesSearch && matchesTags
  })

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="border-b border-orange-200 bg-cream-50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-cream-50" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-amber-600 hover:bg-orange-100">
                <Github className="w-4 h-4" />
              </Button>
              <Link href="/post">
                <Button className="bg-orange-400 hover:bg-orange-500 text-cream-50 rounded-full px-6">
                  <Plus className="w-4 h-4 mr-2" />
                  New Idea
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="text-amber-600 hover:bg-orange-100">
                Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-orange-200 bg-cream-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex">
              <button
                onClick={() => setActiveTab("Home")}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Home"
                    ? "border-orange-400 text-amber-900"
                    : "border-transparent text-amber-600 hover:text-amber-900"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveTab("Trending")}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Trending"
                    ? "border-orange-400 text-amber-900"
                    : "border-transparent text-amber-600 hover:text-amber-900"
                }`}
              >
                Trending
              </button>
            </div>
            <div className="text-sm text-amber-600">ambassadors</div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-5 h-5" />
            <Input
              placeholder="Search ideas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-full border-orange-200 focus:border-orange-400 focus:ring-orange-200 bg-cream-50"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className={`cursor-pointer transition-all duration-200 rounded-full ${
                  selectedTags.includes(tag)
                    ? "bg-orange-400 text-cream-50 hover:bg-orange-500"
                    : "border-orange-200 text-amber-700 hover:border-orange-400 hover:bg-orange-50"
                }`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="space-y-4 max-w-2xl mx-auto">
          {filteredIdeas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              upvotedIdeas={upvotedIdeas}
              handleUpvote={handleUpvote}
              />
          ))}
        </div>

        {filteredIdeas.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold text-amber-700 mb-2">No ideas found</h3>
            <p className="text-amber-600">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
    </div>
  )
}
