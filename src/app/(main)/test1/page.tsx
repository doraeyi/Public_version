"use client"

import { useState, useEffect, useRef } from "react"
import {
  Search,
  Star,
  MessageSquare,
  FileText,
  Briefcase,
  Film,
  ChevronLeft,
  ChevronRight,
  Zap, // 新增圖示
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

const categories = [
  
  { id: "favorites", label: "我的最愛", icon: Star, disabled: false },
  { id: "all", label: "全部", icon: null, disabled: false },
  { id: "communication", label: "對話互動", icon: MessageSquare, disabled: false },
  { id: "document", label: "文件智能", icon: FileText, disabled: false },
  { id: "business", label: "商務助手", icon: Briefcase, disabled: false },
  { id: "media", label: "媒體內容", icon: Film, disabled: false },
  { id: "orchestration", label: "系統整合", icon: Zap, disabled: true },
]

const agents = [
  // A: 對話互動 (Communication Bots)
  {
    id: 1,
    name: "對話助手",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/red-robot-mascot.jpg",
    category: "communication",
  },
  {
    id: 8,
    name: "翻譯助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 9,
    name: "語音轉文字",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 10,
    name: "文字轉語音",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 11,
    name: "圖片轉文字",
    developer: "@All Public",
    image: "/video-analysis-icon.jpg",
    category: "communication",
  },
  // B: 文件智能 (Document Intelligence)
  {
    id: 12,
    name: "文件助手",
    developer: "@All Public",
    image: "/document-analysis-icon.jpg",
    category: "document",
  },
  {
    id: 13,
    name: "規格書助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 14,
    name: "知識管理助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 15,
    name: "線路圖比對助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 16,
    name: "全球專利助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "document",
  },
  // C: 商務類 (Business Bots)
  {
    id: 17,
    name: "EdgeXpert 產品助手",
    developer: "@All Public",
    image: "/business-report-icon.jpg",
    category: "business",
  },
  {
    id: 18,
    name: "財務助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "business",
  },
  {
    id: 19,
    name: "會議助理",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "business",
  },
  // D: 媒體內容類 (Media Bots)
  {
    id: 20,
    name: "圖意探險家",
    developer: "@All Public",
    image: "/video-analysis-icon.jpg",
    category: "media",
  },
  {
    id: 21,
    name: "繪圖助手",
    developer: "@All Public",
    image: "/placeholder.svg",
    category: "media",
  },
]

const backgroundImages = [
  "/pcb/test/AIforce_v1.jpg",
  "/pcb/test/AIforce_v2.jpg",
  "/pcb/test/AIforce_v3.jpg",
  "/pcb/test/AIforce_v3_full.jpg",
  "/pcb/test/AIforce_v4.jpg",
  "/pcb/test/AIforce_v5.jpg",
  "/pcb/test/AIforce_v6.jpg",
  "/pcb/test/AIforce_v7_full.jpg",
  "/pcb/test/AIforce_v8_full.jpg",
  "/pcb/test/AIforce_v9_full.jpg",
]

const descriptionBadgeClasses: { [key: string]: string } = {
  "對話助手": "bg-blue-100 text-blue-800",
  "翻譯助手": "bg-green-100 text-green-800",
  "語音轉文字": "bg-purple-100 text-purple-800",
  "文字轉語音": "bg-orange-100 text-orange-800",
  "圖片轉文字": "bg-indigo-100 text-indigo-800",
  "文件助手": "bg-red-100 text-red-800",
  "規格書助手": "bg-yellow-100 text-yellow-800",
  "知識管理助手": "bg-pink-100 text-pink-800",
  "線路圖比對助手": "bg-teal-100 text-teal-800",
  "全球專利助手": "bg-cyan-100 text-cyan-800",
  "EdgeXpert 產品助手": "bg-lime-100 text-lime-800",
  "財務助手": "bg-amber-100 text-amber-800",
  "會議助理": "bg-emerald-100 text-emerald-800",
  "圖意探險家": "bg-sky-100 text-sky-800",
  "繪圖助手": "bg-rose-100 text-rose-800",
}

const getDescriptionClasses = (description: string) => {
  const keyword = Object.keys(descriptionBadgeClasses).find((key) =>
    description.includes(key)
  )
  return keyword ? descriptionBadgeClasses[keyword] : "bg-gray-100 text-gray-800"
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const [favorites, setFavorites] = useState<number[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleToggleFavorite = (agentId: number) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(agentId)) {
        return prevFavorites.filter((id) => id !== agentId)
      } else {
        return [...prevFavorites, agentId]
      }
    })
  }

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext(false) // Use handleNext for auto-advance
    }, 5000) // 每 5 秒更換一次圖片
    return () => clearInterval(timer)
  }, [])

  const handlePrev = () => {
    setCurrentBgIndex(
      (prevIndex) => (prevIndex - 1 + backgroundImages.length) % backgroundImages.length
    )
  }

  const handleNext = (isManual = true) => {
    setCurrentBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length)
  }

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) 

    if (!matchesSearch) return false

    if (activeCategory === "favorites") {
      return favorites.includes(agent.id)
    }

    if (activeCategory === "all") {
      return true
    }

    return agent.category === activeCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="https://aiforce.msi.com/assets/msi-aiforce-C19Bi2bj.png"
              alt="MSI AI Force Logo"
              className="h-8"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
           
            <a href="#" className="text-foreground/90 font-bold border-b-2 border-foreground pb-1">
              AI 智能助手
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              AI 論壇
            </a>
          </nav>

          {/* Right Section - 搜尋器移到登出左邊 */}
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm hidden sm:block">繁體中文</span>
            {/* 搜尋器 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
              <Input
                ref={inputRef}
                type="text"
                placeholder={isSearchOpen ? "搜尋 AI Agent" : ""}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setIsSearchOpen(false)}
                className={`
                  transition-all duration-300 ease-in-out h-9 text-sm
                  ${isSearchOpen ? "w-48 pl-9" : "w-9 pl-9 cursor-pointer"}
                `}
              />
            </div>
            <Button variant="outline" className="rounded-full px-6 bg-transparent">
              登出
            </Button>
          </div>
        </div>
      </header>

      

      {/* YouTube-style Category Tabs - 放在中間 */}
      <div className="sticky top-16 z-40 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 py-3 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                disabled={category.disabled}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all
                  disabled:opacity-50 disabled:cursor-not-allowed
                  ${
                    activeCategory === category.id
                      ? "bg-foreground text-background"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }
                `}
              >
                {category.icon && <category.icon className="h-4 w-4" />}
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Cards Grid */}
      <main className="container mx-auto px-4 py-8">
             <div className="w-320 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center justify-center mx-auto">
               {filteredAgents.map((agent) => (
                 <Card
                   key={agent.id}
                   className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
                 >
                   <div className="relative h-16 bg-gray-100/80 py-4 text-center">
                     <button
                       onClick={() => handleToggleFavorite(agent.id)}
                       className={`absolute top-4 right-4 transition-colors ${
                         favorites.includes(agent.id)
                           ? "text-yellow-400"
                           : "text-muted-foreground hover:text-yellow-500"
                       }`}
                     >
                       <Star
                         className="h-5 w-5"
                         fill={
                           favorites.includes(agent.id) ? "currentColor" : "none"
                         }
                       />
                     </button>
                     <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-4 border-white bg-muted shadow-sm">
                       <img
                         src={agent.image || "/placeholder.svg"}
                         alt={agent.name}
                         className="h-full w-full object-cover"
                       />
                     </div>
                   </div>
                   <div className="flex flex-grow flex-col p-6 text-center">
                     <div className="flex-grow">
                       <h3 className="text-lg font-semibold mb-1">{agent.name}</h3>
                       <p className="text-sm text-muted-foreground mb-3">
                         開發者：{agent.developer}
                       </p>
                       {/* <div className="flex h-[50px] items-center justify-center">
                         <span
                           className={`rounded-md px-2 py-1 text-xs font-medium ${getDescriptionClasses(
                             agent.description
                           )}`}
                         >
                           {agent.description}
                         </span>
                       </div> */}
                     </div>
                     <div className=" mt-4 flex flex-col gap-2 items-center justify-center mx-auto">
                       <Button variant="outline" className="border border-gray-500 rounded-[30px] px-[80px] py-[10px] text-center cursor-pointer">
                         查看介紹
                       </Button>
                       <Button className="border rounded-[30px] px-[80px] py-[10px] text-center cursor-pointer bg-foreground text-background hover:bg-foreground/90">
                         進入對話
                       </Button>
                     </div>
                   </div>
                 </Card>
               ))}
             </div>
     
             {filteredAgents.length === 0 && (
               <div className="text-center py-16 text-muted-foreground">
                 <p>找不到符合條件的 AI Agent</p>
               </div>
             )}
           </main>
      
    </div>
  )
}
