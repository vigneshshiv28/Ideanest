"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useUserStore } from "@/stores/useUserStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { createClient } from "@/lib/supabase"

export default function PostIdeaPage() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const user = useUserStore((state) => state.user)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const { error } = await createClient().from("ideas").insert({
      title: title,
      description: description,
      user_id: user?.id,
    })

    setTitle("")
    setDescription("")
    setIsSubmitting(false)

    if (error) {
      console.error(error.message)
    }

    alert("idea posted successfully!")
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-border/50">
        <div className="max-w-2xl mx-auto px-3 py-3 sm:px-4 sm:py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="link" size="sm" className="transition-all duration-300 hover:scale-105">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Ideas
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-3 py-4 sm:px-4 sm:py-8">

        <div className="text-center mb-8 animate-in slide-in-from-top-4 duration-700">
          <h2 className="text-3xl font-bold mb-3">What would you love to see built?</h2>
          <p className="text-muted-foreground">
            Share your project idea with the community. Be descriptive and inspiring!
          </p>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 animate-in slide-in-from-bottom-4 duration-700">
          <CardHeader>
            <CardTitle className="text-xl">Tell us about your idea</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Project Title *
                </label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., AI-Powered Plant Care Assistant"
                  required
                  className="rounded-xl transition-all  border-border/60 duration-300 focus:shadow-lg focus:shadow-primary/20 focus:ring-2 focus:ring-primary/20 border-2 focus:border-primary"
                />
                <p className="text-xs text-muted-foreground">Make it catchy and descriptive!</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Description *
                </label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your idea in detail. What problem does it solve? Who would use it? What features would it have?"
                  required
                  rows={6}
                  className="rounded-xl resize-none  border-border/60 transition-all duration-300 focus:shadow-lg focus:shadow-primary/20 focus:ring-2 focus:ring-primary/20 border-2 focus:border-primary"
                />
                <p className="text-xs text-muted-foreground">
                  {description.length}/500 characters • Be specific and inspiring!
                </p>
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={!title.trim() || !description.trim() || isSubmitting}
                  className={`w-full rounded-xl py-3 font-medium transition-all duration-300 ${
                    isSubmitting
                      ? "cursor-not-allowed"
                      : "shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Posting your idea...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Share with the Community
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
