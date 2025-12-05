'use client'

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import UserMenu from "@/components/layout/sidebar/user-menu"
import { IconMsi } from '@/components/layout/icons/msi'
import { getSidebarItems } from '@/app/config/sidebar'

import Link from "next/link"
import { usePathname } from 'next/navigation'



export function AppSidebar() {
  const pathname = usePathname()
  const sidebarItems = getSidebarItems(pathname)

  return (
     <Sidebar  className="z-20">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="#">
                <div className=" size-12 items-center justify-center rounded-lg">
                  <IconMsi className="size-12" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-bold italic text-xl">研發</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {sidebarItems.map((item) => (
              item.isHeader ? (
                <SidebarGroupLabel key={item.title}>{item.title}</SidebarGroupLabel>
              ) : (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            ))}
          </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>
      <SidebarFooter>
        <UserMenu/>
      </SidebarFooter>
    </Sidebar>
  )
}