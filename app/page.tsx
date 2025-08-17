"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { createClient } from "@/lib/supabase"
import { useIdeaStore } from "@/stores/useIdeaStores"
import { useUserStore } from "@/stores/useUserStore"
import LoginCard from "@/components/LoginCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "next-themes"
import { IdeaDetailsModal } from "@/components/IdeaDetailModule"
import { useRouter } from "next/navigation"
import { IdeaCard } from "@/components/IdeaCard"
import { Search, Plus, User ,Loader2, Home, TrendingUp, LogIn, LogOut, Sun, Moon } from "lucide-react"
import { Idea } from "@/types/ideas"

const IDEAS_PER_PAGE = 10

interface VoteRecord {
  user_id: string;
}

interface UserRecord {
  name: string;
}

interface IdeaRecord {
  id: string;
  title: string;
  description: string;
  created_at: string;
  users?: UserRecord;
  votes?: VoteRecord[];
  author_name?: string;
  upvote_count?: number;
  voter_ids?: string[];
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState("Home")
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null)
  const [showIdeaDetails, setShowIdeaDetails] = useState(false)
  const router = useRouter() 

  const {
    homeIdeas,
    trendingIdeas,
    homePage,
    trendingPage,
    homeHasMore,
    trendingHasMore,
    setHomeIdeas,
    addHomeIdeas,
    setTrendingIdeas,
    addTrendingIdeas,
    setHomeHasMore,
    setTrendingHasMore,
    incrementHomePage,
    incrementTrendingPage,
    updateIdea,
    recalculateUpvoteStatus,
    resetState,
  } = useIdeaStore()
  
  const user = useUserStore((state) => state.user)
  const setUser = useUserStore((state) => state.setUser)
  
  const [showLogin, setShowLogin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  const observerRef = useRef<IntersectionObserver | null>(null)

  const currentIdeas = activeTab === "Home" ? homeIdeas : trendingIdeas
  const currentHasMore = activeTab === "Home" ? homeHasMore : trendingHasMore

  useEffect(() => {
    const supabase = createClient()
    const initializeApp = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const initialUser = session?.user ?? null
      setUser(initialUser)
      resetState()
      await fetchIdeas("Home", 0, true, initialUser?.id)
      setIsLoading(false)
    }

    initializeApp()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const currentUser = session?.user ?? null
        setUser(currentUser)
        recalculateUpvoteStatus(currentUser?.id)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [setUser, recalculateUpvoteStatus, resetState])

  const calculateTimeAgo = (timestamp: string): string => {
    const diff = Date.now() - new Date(timestamp).getTime()
    const seconds = Math.floor(diff / 1000)
    if (seconds < 60) return "just now"
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
    const days = Math.floor(hours / 24)
    return `${days} day${days > 1 ? 's' : ''} ago`
  }
  
  const fetchIdeas = async (
    tab: "Home" | "Trending", 
    pageToFetch: number, 
    isInitial: boolean = false, 
    currentUserId?: string | null
  ) => {
    setIsLoading(true)

    const from = pageToFetch * IDEAS_PER_PAGE
    const to = from + IDEAS_PER_PAGE - 1

    try {
      let data, error;

      if (tab === 'Home') {
        ({ data, error } = await createClient()
          .from('ideas')
          .select(`id, title, description, created_at, users!user_id(name), votes!project_id(user_id)`)
          .range(from, to)
          .order('created_at', { ascending: false }))
      } else {

        ({ data, error } = await createClient()
          .rpc('get_trending_ideas', {
            limit_count: IDEAS_PER_PAGE,
            offset_count: from,
          }))
      }
      
      if (error) throw error

      if(tab ==='Home'){
        console.log("Fetched Home raw Ideas:", data)
      }
      if(tab ==='Trending'){
        console.log("Fetched Trending raw Ideas:", data)
      }
      const userId = currentUserId !== undefined ? currentUserId : useUserStore.getState().user?.id
  
      const fetchedIdeas: Idea[] = data.map((idea:IdeaRecord) => {
        const voterIds = idea.votes?.map((vote:VoteRecord)  => vote.user_id) || []
        return {
          id: idea.id,
          title: idea.title,
          description: idea.description,
          author: idea.users?.name || idea.author_name || "Anonymous",
          upvotes: voterIds.length || idea.upvote_count || 0,
          timeAgo: calculateTimeAgo(idea.created_at),
          voterIds: voterIds || idea.voter_ids || [],
          isUpvoted: userId ? (voterIds || idea.voter_ids || []).includes(userId) : false,
        }
      })
      
      if (tab === 'Home') {
        console.log("Fetched Home Ideas:", fetchedIdeas)
        if (isInitial) setHomeIdeas(fetchedIdeas)
        else addHomeIdeas(fetchedIdeas)
        setHomeHasMore(fetchedIdeas.length === IDEAS_PER_PAGE)
      } else {
        console.log("Fetched Trending Ideas:", fetchedIdeas)      
        if (isInitial) setTrendingIdeas(fetchedIdeas)
        else addTrendingIdeas(fetchedIdeas)
        setTrendingHasMore(fetchedIdeas.length === IDEAS_PER_PAGE)
      }
    } catch (error) {
      console.error("Error fetching ideas:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpvote = async (ideaId: string) => {
    if (!user) {
      setShowLogin(true)
      return
    }

    const currentIdea = currentIdeas.find((idea) => idea.id === ideaId)
    if (!currentIdea) return

    const isCurrentlyUpvoted = currentIdea.isUpvoted
    const updatedIdea: Idea = {
      ...currentIdea,
      isUpvoted: !isCurrentlyUpvoted,
      upvotes: isCurrentlyUpvoted ? currentIdea.upvotes - 1 : currentIdea.upvotes + 1,
      voterIds: isCurrentlyUpvoted
        ? currentIdea.voterIds.filter(id => id !== user.id)
        : [...currentIdea.voterIds, user.id]
    }

    updateIdea(updatedIdea)
    console.log("Updated Idea:", updatedIdea)

    try {
      if (isCurrentlyUpvoted) {
        const { error } = await createClient()
          .from("votes")
          .delete()
          .match({ user_id: user.id, project_id: ideaId })
        if (error) throw error
      } else {
        const { error } = await createClient()
          .from("votes")
          .insert({ user_id: user.id, project_id: ideaId })
        if (error) throw error
      }
      fetchIdeas("Trending",0, true, user.id)
    } catch (error) {
      console.error("Error handling upvote:", error)
      updateIdea(currentIdea)
    }
  } 

  const handleTabChange = (tab: "Home" | "Trending") => {
    if (activeTab === tab) return
    setActiveTab(tab)
    setSearchQuery("")

    if (tab === "Trending" && trendingIdeas.length === 0) {
      fetchIdeas("Trending", 0, true, user?.id)
    } else if (tab === "Home" && homeIdeas.length === 0) {
      fetchIdeas("Home", 0, true, user?.id)
    }
  }

  const handleIdeaClick = (ideaID: string) => {
    setSelectedIdeaId(ideaID)
    setShowIdeaDetails(true)
  }

  const handleCloseIdeaDetails = () => {
    setShowIdeaDetails(false)
    setSelectedIdeaId(null)
  }

  const lastIdeaElementCallback = useCallback((node: HTMLDivElement) => {
    if (isLoading || !currentHasMore) return
    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && currentHasMore) {
        if (activeTab === "Home") {
          incrementHomePage()
          fetchIdeas("Home", homePage + 1)
        } else {
          incrementTrendingPage()
          fetchIdeas("Trending", trendingPage + 1)
        }
      }
    })

    if (node) observerRef.current.observe(node)
  }, [isLoading, currentHasMore, activeTab, homePage, trendingPage, incrementHomePage, incrementTrendingPage, fetchIdeas])


  const handleNewIdea = ()=>{
    if(!user){
      setShowLogin(true)
      return
    }
    router.push('/post') 
  }

  const filteredIdeas = currentIdeas.filter(
    (idea) =>
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background transition-all duration-500 ease-in-out">
      <div className="max-w-2xl mx-auto">
       <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl">
          <div className="px-3 py-3 sm:px-4 sm:py-4">
            <div className="relative flex items-center justify-center">
              <div className="absolute left-0 flex items-center">
                {user ? (
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="p-2 transition-all duration-300 hover:scale-110 active:scale-95 group relative overflow-hidden"
                      onClick={async () => {
                        const supabase = createClient()
                        if (supabase) await supabase.auth.signOut()
                      }}
                    >
                      <LogOut className="w-5 h-5 text-chart-1 hover:text-chart-5 transition-all duration-300 " />
                    </Button>
                  </div>
                ) : (
                  <div className="group relative">
                    <Button
                      variant="secondary"                      
                      size="sm"
                      className="p-2 transition-all duration-300 hover:scale-110 active:scale-95 group relative overflow-hidden"
                      onClick={() => setShowLogin(true)}
                    >
                      <LogIn className="w-5 h-5 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                    </Button>
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border shadow-lg backdrop-blur-sm">
                      Sign in
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 justify-center group">
                <h1 className="text-2xl font-bold text-foreground transition-all duration-500 group-hover:text-primary">
                  Ideanest
                </h1>
              </div>
              <div className="absolute right-0 flex items-center gap-2">
                <div className="group relative">
                  <Button
                    size="sm"
                    className="p-2 transition-all duration-500 hover:scale-110 active:scale-95 group relative overflow-hidden rounded-full border border-transparent"
                    onClick={theme === "dark" ? () => setTheme("light") : () => setTheme("dark")}
                  >
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <Sun
                        className={`w-5 h-5 absolute transition-all duration-700 ease-out transform ${
                          theme === "dark" ? "opacity-0 scale-0 rotate-[360deg]" : "opacity-100 scale-100 rotate-0"
                        } group-hover:rotate-[30deg]`}
                      />
                      <Moon
                        className={`w-5 h-5 absolute transition-all duration-700 ease-out transform ${
                          theme === "dark" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-[-360deg]"
                        } group-hover:rotate-[-30deg]`}
                      />
                    </div>
                  </Button>
                </div>
                <div className="group relative">

                    <Button
                      onClick={handleNewIdea}
                      size="sm"
                      className="rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-xl hover:shadow-primary/30 group relative overflow-hidden bg-primary hover:bg-primary/90 border border-primary/20 hover:border-primary/40"
                    >
                      <Plus className="w-4 h-4 transition-all duration-300 group-hover:rotate-180 text-primary-foreground" />
                    </Button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="px-3 sm:px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="relative flex gap-1 bg-muted/50 rounded-full p-1 shadow-sm backdrop-blur-sm transition-colors duration-500 ease-in-out hover:shadow-md border border-border/30 hover:border-border/50">
              <div 
                className={`absolute top-1 bottom-1 w-10 bg-primary rounded-full shadow-md transition-all duration-500 ease-in-out ${
                  activeTab === "Home" ? "left-1" : "left-11"
                } shadow-primary/30`}
              ></div>
              <div className="group relative z-10">
                <button
                  onClick={() => handleTabChange("Home")}
                  className={`p-2 rounded-full transition-colors duration-500 ease-in-out hover:scale-105 active:scale-95 group relative overflow-hidden ${
                    activeTab === "Home" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label="Home feed"
                >
                  <Home
                    className={`w-5 h-5 transform transition-transform duration-500 ease-in-out ${
                      activeTab === "Home" ? "scale-110 text-background" : "group-hover:scale-110 scale-100"
                    }`}
                  />
                </button>
              </div>
              <div className="group relative z-10">
                <button
                  onClick={() => handleTabChange("Trending")}
                  className={`p-2 rounded-full transition-colors duration-500 ease-in-out hover:scale-105 active:scale-95 group relative overflow-hidden ${
                    activeTab === "Trending" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label="Trending ideas"
                >
                  <TrendingUp
                    className={`w-5 h-5 transform transition-transform duration-500 ease-in-out ${
                      activeTab === "Trending" ? "scale-110 text-background" : "group-hover:scale-110 scale-100"
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ease-in-out group-focus-within:text-primary group-focus-within:scale-110 group-focus-within:translate-x-0.5" />
                <Input
                  placeholder="Search brilliant ideas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 sm:pl-10 rounded-full bg-background/70 backdrop-blur-sm border-2 border-border/60 transition-all duration-300 ease-in-out hover:bg-background/90 focus:border-primary hover:border-border/80 focus:shadow-lg focus:shadow-primary/20 hover:shadow-md focus:ring-2 focus:ring-primary/20 group"
                />
                {searchQuery && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-primary/50 shadow-sm"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <main className="px-3 py-4 sm:px-4 sm:py-8">
          <div className="space-y-3 sm:space-y-4">
            {filteredIdeas.map((idea, index) => (
              <div
                key={idea.id}
                ref={index === filteredIdeas.length - 1 ? lastIdeaElementCallback : null}
                className="transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                <IdeaCard idea={idea} handleUpvote={handleUpvote} onIdeaClick={handleIdeaClick}/>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-center py-6 sm:py-8">
                <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-md border border-border">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <span className="text-base text-muted-foreground">Loading more ideas...</span>
                </div>
              </div>
            )}

            {!currentHasMore && filteredIdeas.length > 0 && (
              <div className="text-center py-6 sm:py-8">
                <div className="bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-md inline-block border border-border">
                  <p className="text-muted-foreground text-base">You&apos;ve reached the end!</p>
                </div>
              </div>
            )}
          </div>

          {filteredIdeas.length === 0 && !isLoading && (
            <div className="text-center py-8 sm:py-12">
               <div className="w-24 h-24 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 shadow-md border border-border">
                <Search className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No ideas found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          )}
        </main>
      </div>

      <LoginCard
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />
   
      <IdeaDetailsModal
        ideaID={selectedIdeaId}
        isOpen={showIdeaDetails}
        onClose={handleCloseIdeaDetails}
        handleUpvote={handleUpvote}
      />
    </div>
  )
}