"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useUserStore } from "@/stores/useUserStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Lightbulb, Plus, X, Sparkles } from "lucide-react"
import { createClient } from "@/lib/supabase"

const suggestedTags = [
  "AI",
  "Mobile",
  "Web",
  "Community",
  "Education",
  "Health",
  "Finance",
  "Gaming",
  "Productivity",
  "Social",
  "E-commerce",
  "Travel",
]

export default function PostIdeaPage() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [customTag, setCustomTag] = useState("")
  const user = useUserStore((state) => state.user)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const addTag = (tag: string) => {
    if (!tags.includes(tag) && tags.length < 5) {
      setTags([...tags, tag])
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const addCustomTag = () => {
    if (customTag.trim() && !tags.includes(customTag.trim()) && tags.length < 5) {
      setTags([...tags, customTag.trim()])
      setCustomTag("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    
    const { data, error } = await createClient()
      .from("ideas")
      .insert({
        title: title,      
        description: description, 
        user_id: user?.id,  
      });

    // Reset form
    setTitle("")
    setDescription("")
    setTags([])
    setIsSubmitting(false)

    if(error){
      console.error(error.message)
    }

    alert("idea posted successfully!")

    // In a real app, you'd redirect to the new idea page
  
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="border-b border-orange-200 bg-cream-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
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
              <h1 className="text-xl font-bold text-amber-900">Share Your Idea</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-orange-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold text-amber-900 mb-3">What would you love to see built?</h2>
            <p className="text-amber-700">
              Share your project idea with the community. Be descriptive and inspiring! ✨
            </p>
          </div>

          {/* Form */}
          <Card className="border-orange-200 bg-cream-50 rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-amber-900">Tell us about your idea</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium text-amber-800">
                    Project Title *
                  </label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., AI-Powered Plant Care Assistant"
                    required
                    className="rounded-xl border-orange-200 focus:border-orange-400 focus:ring-orange-200 bg-cream-50"
                  />
                  <p className="text-xs text-amber-600">Make it catchy and descriptive!</p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium text-amber-800">
                    Description *
                  </label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your idea in detail. What problem does it solve? Who would use it? What features would it have?"
                    required
                    rows={6}
                    className="rounded-xl border-orange-200 focus:border-orange-400 focus:ring-orange-200 resize-none bg-cream-50"
                  />
                  <p className="text-xs text-amber-600">
                    {description.length}/500 characters • Be specific and inspiring!
                  </p>
                </div>

                {/* Tags */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-amber-800">Tags (optional, max 5)</label>

                  {/* Selected Tags */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <Badge key={tag} className="bg-orange-400 text-cream-50 rounded-full pr-1">
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-2 hover:bg-cream-100/20 rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Suggested Tags */}
                  <div className="space-y-2">
                    <p className="text-xs text-amber-600">Suggested tags:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedTags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className={`cursor-pointer transition-all duration-200 rounded-full ${
                            tags.includes(tag)
                              ? "opacity-50 cursor-not-allowed"
                              : "border-orange-200 text-amber-700 hover:border-orange-400 hover:bg-orange-50"
                          }`}
                          onClick={() => !tags.includes(tag) && tags.length < 5 && addTag(tag)}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Custom Tag Input */}
                  {tags.length < 5 && (
                    <div className="flex gap-2">
                      <Input
                        value={customTag}
                        onChange={(e) => setCustomTag(e.target.value)}
                        placeholder="Add custom tag..."
                        className="flex-1 rounded-xl border-orange-200 focus:border-orange-400 focus:ring-orange-200 bg-cream-50"
                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCustomTag())}
                      />
                      <Button
                        type="button"
                        onClick={addCustomTag}
                        variant="outline"
                        className="rounded-xl border-orange-200 hover:bg-orange-50 bg-transparent"
                      >
                        Add
                      </Button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={!title.trim() || !description.trim() || isSubmitting}
                    className={`w-full rounded-xl py-3 text-cream-50 font-medium transition-all duration-300 ${
                      isSubmitting
                        ? "bg-amber-400 cursor-not-allowed"
                        : "bg-orange-400 hover:bg-orange-500 shadow-lg hover:shadow-xl"
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-cream-50 border-t-transparent rounded-full animate-spin" />
                        Posting your idea...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Share with the Community
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="mt-6 border-peach-200 bg-peach-50 rounded-2xl">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-peach-800 mb-3">💡 Tips for a great idea post:</h3>
              <ul className="space-y-2 text-sm text-peach-700">
                <li>• Be specific about the problem you want solved</li>
                <li>• Describe who would benefit from this project</li>
                <li>• Include any technical preferences or constraints</li>
                <li>• Mention similar apps or websites for reference</li>
                <li>• Think about what would make this project unique</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
