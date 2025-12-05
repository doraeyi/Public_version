import { QueueStatus } from "./components/queue-status/page"
import { Bell } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="font-bold text-xl">MSI K000</div>
          </div>

          <div className="flex items-center gap-4">
            {/* 通知鈴鐺 */}
            <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>

            {/* 用戶資訊 */}
            <div className="flex items-center gap-2">
              <span className="text-sm">你好！宋亮</span>
              <button className="text-sm text-muted-foreground hover:text-foreground">登出</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="p-6 max-w-7xl mx-auto">
        <div className="flex gap-6">
          {/* 左側主要內容 */}
          <div className="flex-1 bg-background rounded-lg shadow-sm border p-6">
            <h1 className="text-xl font-semibold mb-4">Properties Check</h1>
            <p className="text-muted-foreground">主要內容區域</p>
          </div>

          <div className="shrink-0">
            <QueueStatus currentPosition={10} totalInQueue={25} estimatedWaitMinutes={15} userName="宋亮" />
          </div>
        </div>
      </main>
    </div>
  )
}
