"use client"

import { useEffect, useState, useCallback, useRef, useId } from "react"
import { createClient } from "@/lib/supabase"
import { useIdeaStore } from "@/stores/useIdeaStores"
import { useUserStore } from "@/stores/useUserStore"
import LoginCard from "@/components/LoginCard"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IdeaCard } from "@/components/IdeaCard"
import { Heart, Search, Plus, Lightbulb, Github, Loader2 } from "lucide-react"
import { Idea } from "@/types/ideas"

const IDEAS_PER_PAGE = 2

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("Home")
  const ideas = useIdeaStore((state) => state.ideas)
  const setIdeas = useIdeaStore((state) => state.setIdeas)
  const updateIdea = useIdeaStore((state) => state.updateIdea)
  const addIdeas = useIdeaStore((state) => state.addIdeas)
  const user = useUserStore((state) => state.user)
  const setUser = useUserStore((state) => state.setUser)
  
  const [showLogin, setShowLogin] = useState(false)
  const [page, setPage] = useState(0) 
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const lastIdeaElementRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    createClient().auth.getSession().then(({ data }) => {
      console.log("Session data:", data.session)
      setUser(data.session?.user ?? null)
    })

    const { data: authListener } = createClient().auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => authListener.subscription.unsubscribe()
  }, [setUser])
  

  const calculateTimeAgo = (timestamp: string) => {
    const millisecondsTime = Date.now() - new Date(timestamp).getTime();

    if(millisecondsTime < 60000) {
      return "just now";
    }

    const minutes = Math.floor(millisecondsTime / 60000);
    if(minutes < 60) {
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    }

    const hours = Math.floor(minutes / 60);
    if(hours < 24) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }

    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }

  const fetchIdeas = async(page: number, isInitial: boolean = false) =>{
    if(isLoading || (!hasMore && !isInitial)) return

    setIsLoading(true);

    var from = page*IDEAS_PER_PAGE;
    var to = from+IDEAS_PER_PAGE-1;
    try {
      const {data,count ,error} = await createClient()
        .from('ideas')
        .select(
          `
          id,
          title,
          description,
          created_at,
          users!user_id(name), 
          votes!project_id(user_id)       
          `,
          { count: 'exact' }
        )
        .range(from, to)
        .order('created_at', { ascending: false });

      if (error){
        throw new Error(error.message)
      }
      console.log("user", user?.id)
      console.log("Fetched ideas data:", data)
      var fetchedIdeas:Idea[] = data.map((idea)=>{
        return{
          "id":idea.id,
          "title":idea.title,
          "description":idea.description,
          "author":idea.users?.name || "Unknown User",
          "upvotes":idea.votes.length,
          "timeAgo": calculateTimeAgo(idea.created_at),
          "isUpvoted": idea.votes.some((vote) => vote.user_id === user?.id)
        }
      })

      if(isInitial){
        setIdeas(fetchedIdeas)
      } else{
        addIdeas(fetchedIdeas)
      }

      if(count && count <= from+fetchedIdeas.length){
        setHasMore(false);
      } else{
        setHasMore(true);
      }

      
      
    } catch (error) {
      console.error("Error fetching ideas:", error)
    } finally{
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user !== undefined) { 
      setPage(0);
      setHasMore(true);
      fetchIdeas(0, true);
    }
  }, [user?.id]);  
  
  const handleUpvote = async (ideaId: string) => {
    if (!user) {
      setShowLogin(true) 
      return
    }

    const currentIdea = ideas.find((idea) => idea.id === ideaId)
    if (!currentIdea) return

    try {
      if (currentIdea.isUpvoted) {

        const { error } = await createClient()
          .from("votes")
          .delete()
          .match({
            user_id: user.id,
            project_id: ideaId,
          })

        if (error) {
          console.error("Error removing upvote:", error)
          return
        }


        const updatedIdea: Idea = {
          ...currentIdea,
          isUpvoted: false,
          upvotes: currentIdea.upvotes - 1
        }
        updateIdea(updatedIdea)

      } else {

        const { error } = await createClient()
          .from("votes")
          .insert({
            user_id: user.id,
            project_id: ideaId,
          })

        if (error) {
          console.error("Error adding upvote:", error)
          return
        }


        const updatedIdea: Idea = {
          ...currentIdea,
          isUpvoted: true,
          upvotes: currentIdea.upvotes + 1
        }
        updateIdea(updatedIdea)
      }
    } catch (error) {
      console.error("Error handling upvote:", error)
    }
  } 

    const lastIdeaElementCallback = useCallback((node: HTMLDivElement) => {
    if (isLoading) return;
    
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore && !isLoading) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchIdeas(nextPage);
      }
    }, {
      threshold: 1.0,
      rootMargin: '100px'
    }); 
    
    if (node) observerRef.current.observe(node);
    lastIdeaElementRef.current = node;
  }, [isLoading, hasMore, page]);

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);


  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const handleNewIdea = () => {
    if(!user){
      setShowLogin(true) 
      return
    }
  }

  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-warm">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="border-b border-warm bg-warm sticky top-0 z-50">
          <div className="px-3 py-3 sm:px-4 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="card-logo">
                  <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 icon-light" />
                </div>
                <span className="hidden sm:block text-lg font-semibold text-warm">Ideas</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-3">
                <Button variant="ghost" size="sm" className="btn-outline-warm hover:bg-[#fef3e7]">
                  <Github className="w-4 h-4" />
                  <span className="hidden sm:inline ml-2">GitHub</span>
                </Button>
                <Link href="/post">
                  <Button onClick={handleNewIdea} className="btn-primary">
                    <Plus className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">New Idea</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" className="btn-outline-warm hover:bg-[#fef3e7]" onClick={() => setShowLogin(true)}>
                  Login
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="border-b border-warm bg-warm">
          <div className="px-3 sm:px-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-1">
                <button onClick={() => setActiveTab("Home")} className={activeTab === "Home" ? "tab-active" : "tab-inactive"}>
                  Home
                </button>
                <button onClick={() => setActiveTab("Trending")} className={activeTab === "Trending" ? "tab-active" : "tab-inactive"}>
                  Trending
                </button>
              </div>
              <div className="hidden sm:block text-sm text-warm">ambassadors</div>
            </div>
          </div>
        </div>

        {/* Search */}
        <main className="px-3 py-4 sm:px-4 sm:py-8">
          <div className="mb-6 sm:mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 search-icon w-4 h-4 sm:w-5 sm:h-5" />
              <Input
                placeholder="Search ideas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-warm"
              />
            </div>
          </div>

          {/* Ideas */}
          <div className="space-y-3 sm:space-y-4">
            {filteredIdeas.map((idea, index) => (
              <div key={idea.id} ref={index === filteredIdeas.length - 1 ? lastIdeaElementCallback : null}>
                <IdeaCard idea={idea} handleUpvote={handleUpvote} />
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-center py-6 sm:py-8">
                <div className="flex items-center gap-2 text-warm">
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  <span className="text-sm sm:text-base">Loading more ideas...</span>
                </div>
              </div>
            )}
            {!hasMore && filteredIdeas.length > 0 && (
              <div className="text-center py-6 sm:py-8">
                <p className="text-warm text-sm sm:text-base">You've reached the end! 🎉</p>
              </div>
            )}
            {filteredIdeas.length === 0 && (
              <div className="text-center py-8 sm:py-12">
                <div className="empty-state-icon">
                  <Search className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                </div>
                <h3 className="empty-state-heading mb-2">No ideas found</h3>
                <p className="empty-state-text">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-xl w-full max-w-sm text-center">
            <LoginCard />
            <button className="mt-4 text-sm text-gray-500 hover:underline" onClick={() => setShowLogin(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
  
}


