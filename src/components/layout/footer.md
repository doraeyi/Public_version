# Footer 組件說明

## 概述

Footer 是網站底部組件，支援兩種顯示模式：
- **完整模式**：包含系統選單 (SystemMenu) + 版權資訊
- **簡潔模式**：僅顯示版權資訊

兩種模式都會顯示龍的背景圖，保持視覺一致性。

## 使用方式

### 基本用法

```tsx
import Footer from '@/components/layout/footer'

// 預設顯示完整的 SystemMenu
<Footer />

// 等同於
<Footer showSystemMenu={true} />
```

### 只顯示版權資訊（隱藏 SystemMenu）

```tsx
<Footer showSystemMenu={false} />
```

## Props

| 參數 | 型別 | 預設值 | 說明 |
|------|------|--------|------|
| `showSystemMenu` | `boolean` | `true` | 是否顯示系統選單。設為 `false` 時只顯示版權資訊 |

## 特色功能

### 1. 完整模式 (`showSystemMenu={true}`)

顯示內容：
- 龍的背景圖
- 液態玻璃效果 (Liquid Glass UI)
- 5 欄系統選單分類：
  - 品質
  - 服務
  - 研發
  - 管理
  - 資源
- 版權資訊（在玻璃效果內部）

### 2. 簡潔模式 (`showSystemMenu={false}`)

顯示內容：
- 龍的背景圖
- 液態玻璃效果（僅包裹版權資訊）
- 版權資訊

## 在 Layout 中使用

### 方式 1: 直接設定 Props

```tsx
// src/app/(main)/layout.tsx
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer showSystemMenu={false} />
    </>
  )
}
```

### 方式 2: 根據路徑動態判斷

```tsx
'use client'

import { usePathname } from 'next/navigation'
import Footer from '@/components/layout/footer'

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAnalysisPage = pathname.includes('/analysis')

  return (
    <>
      {children}
      <Footer showSystemMenu={!isAnalysisPage} />
    </>
  )
}
```

## 系統選單配置

系統選單的連結定義在組件內部的 `menuSections` 陣列：

```tsx
const menuSections: MenuSection[] = [
  {
    title: '品質',
    items: [
      { title: 'IMS', href: '/DQA/Code/IMS/MyIssue.aspx' },
      { title: 'IMS FAE', href: 'http://fae/' },
      // ... 更多項目
    ],
  },
  // ... 更多分類
]
```

### 修改選單項目

若需新增或修改選單項目，請直接編輯 `footer.tsx` 中的 `menuSections` 陣列。

## 樣式說明

### 背景效果
- 背景圖：`https://dqa.msi.com.tw/Code/New_ORG/img/SystemBG.png`
- 使用 `cover` 模式確保圖片完整覆蓋

### 液態玻璃效果
- 半透明白色背景：`bg-white/20`
- 背景模糊：`backdrop-blur-2xl`
- 玻璃邊框：`border border-white/30`
- 動態漸層動畫：15 秒旋轉一圈的粉藍漸層

### 顏色配置

完整模式：
- 標題：`text-gray-800`，紅色底線 `border-red-600`
- 連結：`text-gray-700`，hover 時變為 `text-red-600`

簡潔模式：
- 版權文字：`text-muted-foreground`

## 範例場景

### 場景 1：一般頁面顯示完整選單

```tsx
// src/app/(main)/layout.tsx
<Footer />  // 預設 showSystemMenu={true}
```

### 場景 2：分析頁面只顯示版權

```tsx
// 動態判斷
const isAnalysisPage = pathname.includes('/analysis')
<Footer showSystemMenu={!isAnalysisPage} />
```

### 場景 3：特定頁面完全自訂

```tsx
// src/app/special-page/layout.tsx
<Footer showSystemMenu={false} />
```

## 注意事項

1. **避免重複渲染**
   - 確保 Footer 只在一個 layout 層級中使用
   - Next.js 的 layout 會嵌套，小心不要在多個 layout 中都加入 Footer

2. **路徑判斷**
   - 使用 `usePathname()` 需要 `'use client'` 指令
   - 考慮 `basePath` 設定，使用 `.includes()` 比 `.startsWith()` 更安全

3. **連結更新**
   - 修改系統選單連結時，請同時更新 `menuSections` 陣列
   - 確保 `target="_blank"` 屬性保留，讓外部連結在新分頁開啟

## 相關檔案

- 組件檔案：`src/components/layout/footer.tsx`
- 使用範例：`src/app/(main)/layout.tsx`
- MSI Logo：`src/components/layout/icons/msi.tsx`

## 版權資訊

版權年份會自動更新為當前年份：
```tsx
const currentYear = new Date().getFullYear()
```

## 更新歷史

- 2025-01-XX：新增 `showSystemMenu` prop，支援動態顯示/隱藏系統選單
- 2025-01-XX：簡潔模式也保留龍背景圖和液態玻璃效果
- 2025-01-XX：初版建立，整合系統選單到 Footer
