'use client'

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/sidebar/app-sidebar"
import Footer from "@/components/layout/footer"
import Flag from "@/components/layout/flag"
import { Separator } from '@/components/ui/separator'
import { PageBreadcrumb } from '@/components/layout/breadcrumb/page-breadcrumb'
import { usePathname } from 'next/navigation'

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAnalysisPage = pathname.includes('/analysis')

  console.log('Current pathname:', pathname, 'isAnalysisPage:', isAnalysisPage)

  return (
    <>{children}</>
    
    // <SidebarProvider>
    //   <AppSidebar />
    //   <div className="flex flex-col flex-1 w-full">
    //     <Flag />
    //     <main className="flex-1">
    //       <div className="flex h-16 shrink-0 items-center gap-2 px-4">
    //       <SidebarTrigger />
    //            <Separator
    //           orientation="vertical"
    //           className="mr-2 data-[orientation=vertical]:h-4"
    //         />
    //         <PageBreadcrumb />
    //         </div>
    //       {children}
    //     </main>
    //     <Footer showSystemMenu={!isAnalysisPage} />
    //   </div>
    // </SidebarProvider>
  )
}