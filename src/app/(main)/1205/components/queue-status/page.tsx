"use client"

import { Users, Clock, FileOutput } from "lucide-react"

interface QueueStatusProps {
  currentPosition: number
  totalInQueue: number
  estimatedWaitMinutes?: number
  userName?: string
}

export function QueueStatus({
  currentPosition,
  totalInQueue,
  estimatedWaitMinutes,
  userName = "用戶",
}: QueueStatusProps) {
  const peopleAhead = currentPosition - 1
  const progressPercentage = totalInQueue > 0 ? ((totalInQueue - currentPosition + 1) / totalInQueue) * 100 : 0

  return (
    <div className="bg-background border rounded-xl shadow-lg overflow-hidden w-72">
      {/* 頂部標題區 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-3">
        <div className="flex items-center gap-2">
          <FileOutput className="w-5 h-5" />
          <span className="font-medium">匯出排隊狀態</span>
        </div>
      </div>

      {/* 主要排隊位置顯示 */}
      {/* <div className="p-4 text-center border-b bg-blue-50">
        <p className="text-sm text-muted-foreground mb-1">您目前排在</p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold text-blue-600">{currentPosition}</span>
          <span className="text-lg text-muted-foreground">/ {totalInQueue}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">位</p>
      </div> */}

      {/* 詳細資訊 */}
      <div className="p-4 space-y-3">
        {/* 進度條 */}
        {/* <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">排隊進度</span>
            <span className="font-medium text-blue-600">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div> */}

        {/* 前面等待人數 */}
        <div className="flex items-center justify-between bg-amber-50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-amber-600" />
            <span className="text-sm text-amber-800">前面等待人數</span>
          </div>
          <span className="text-lg font-bold text-amber-600">{peopleAhead} 人</span>
        </div>

        

        {/* 排隊視覺化 */}
        <div className="pt-2">
          <div className="flex items-center gap-1 justify-center">
            {Array.from({ length: Math.min(totalInQueue, 8) }).map((_, i) => (
              <div
                key={i}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                  i + 1 === currentPosition
                    ? "bg-blue-500 text-white ring-2 ring-blue-300 scale-110"
                    : i + 1 < currentPosition
                      ? "bg-green-400 text-white"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
            ))}
            {totalInQueue > 8 && <span className="text-xs text-muted-foreground ml-1">+{totalInQueue - 8}</span>}
          </div>
          <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-2">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400"></span> 已完成
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> 您的位置
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-muted"></span> 等待中
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
