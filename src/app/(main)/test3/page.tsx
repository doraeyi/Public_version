"use client"

import { useState, useEffect } from "react"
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
  // { id: "all", label: "全部", icon: null, disabled: false },
  { id: "favorites", label: "我的最愛", icon: Star, disabled: false },
  { id: "communication", label: "對話互動", icon: MessageSquare, disabled: false },
  { id: "document", label: "文件智能", icon: FileText, disabled: false },
  { id: "business", label: "商務類", icon: Briefcase, disabled: false },
  { id: "media", label: "媒體內容類", icon: Film, disabled: false },
  { id: "orchestration", label: "系統整合類", icon: Zap, disabled: true },
]

const agents = [
  // A: 對話互動 (Communication Bots)
  {
    id: 1,
    name: "MSI Local",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/red-robot-mascot.jpg",
    category: "communication",
  },
  {
    id: 2,
    name: "deepseek-chat-v3.1",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-brain-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 3,
    name: "gemini-2.5-flash",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-swirl-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 4,
    name: "GPT-5-nano",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-swirl-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 5,
    name: "GPT-5-mini",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-swirl-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 6,
    name: "GPT-4o-mini",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-swirl-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 7,
    name: "GPT-4o-nano",
    developer: "@All Public",
    description: "對話助手 (Chat Bot)",
    image: "/ai-swirl-icon-teal.jpg",
    category: "communication",
  },
  {
    id: 8,
    name: "翻譯機器人",
    developer: "@All Public",
    description: "翻譯助手 (Translation Bot)",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 9,
    name: "音頻文字機",
    developer: "@All Public",
    description: "語音轉文字 (STT Bot)",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 10,
    name: "說書人",
    developer: "@All Public",
    description: "文字轉語音 (TTS Bot)",
    image: "/placeholder.svg",
    category: "communication",
  },
  {
    id: 11,
    name: "圖意探險家",
    developer: "@All Public",
    description: "圖片轉文字 (Vision OCR Bot)",
    image: "/video-analysis-icon.jpg",
    category: "communication",
  },
  // B: 文件智能 (Document Intelligence)
  {
    id: 12,
    name: "文件分析",
    developer: "@All Public",
    description: "文件助手 (Document Bot)",
    image: "/document-analysis-icon.jpg",
    category: "document",
  },
  {
    id: 13,
    name: "Spec Core",
    developer: "@All Public",
    description: "規格書助手 (Spec Bot)",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 14,
    name: "KM",
    developer: "@All Public",
    description: "知識管理助手 (Knowledge Bot)",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 15,
    name: "線路圖比對",
    developer: "@All Public",
    description: "線路圖比對助手 (TrackCAD Bot)",
    image: "/placeholder.svg",
    category: "document",
  },
  {
    id: 16,
    name: "全球專利檢索",
    developer: "@All Public",
    description: "全球專利助手 (Patent Bot)",
    image: "/placeholder.svg",
    category: "document",
  },
  // C: 商務類 (Business Bots)
  {
    id: 17,
    name: "EdgeXpert Agent",
    developer: "@All Public",
    description: "EdgeXpert 產品助手 (EdgeXpert Bot)",
    image: "/business-report-icon.jpg",
    category: "business",
  },
  {
    id: 18,
    name: "客戶信用管理、供應商申請",
    developer: "@All Public",
    description: "財務助手 (Finance Bot)",
    image: "/placeholder.svg",
    category: "business",
  },
  {
    id: 19,
    name: "MSI即時行動Meet",
    developer: "@All Public",
    description: "會議助理 (Meeting Bot)",
    image: "/placeholder.svg",
    category: "business",
  },
  // D: 媒體內容類 (Media Bots)
  {
    id: 20,
    name: "圖意探險家",
    developer: "@All Public",
    description: "圖意探險家 (Image Bot)",
    image: "/video-analysis-icon.jpg",
    category: "media",
  },
  {
    id: 21,
    name: "繪圖助手",
    developer: "@All Public",
    description: "繪圖助手 (Image Generation Bot)",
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
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase())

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
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">msi</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-xl font-semibold">
              AI<span className="italic">force</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground font-medium border-b-2 border-foreground pb-1">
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
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="搜尋 AI Agent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-48 h-9 text-sm"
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        <div className="flex h-[50px] items-center justify-center">
                          <span
                            className={`rounded-md px-2 py-1 text-xs font-medium ${getDescriptionClasses(
                              agent.description
                            )}`}
                          >
                            {agent.description}
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-col gap-2">
                        <Button variant="outline" className="w-full bg-transparent">
                          查看介紹
                        </Button>
                        <Button className="w-full bg-foreground text-background hover:bg-foreground/90">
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
      {/* Hero Section */}
      <section className="fixed bottom-0 left-0 right-0 z-30 py-6 text-center text-white overflow-hidden">
        {backgroundImages.map((bg, index) => (
          <img
            key={bg}
            src={bg}
            alt="Background"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentBgIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/60" /> {/* Overlay for readability */}
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 left-4 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white/70 transition hover:bg-black/50 hover:text-white"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => handleNext()}
          className="absolute top-1/2 right-4 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white/70 transition hover:bg-black/50 hover:text-white"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">MSI AI 智能助手</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            MSI專屬多種AI智能助手，快速解決與協助您的各種問題，提升您的工作效率。
          </p>
        </div>
      </section>
    </div>
  )
}
