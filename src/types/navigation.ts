export interface NavigationItem {
  name: string
  href: string
  icon: React.ReactNode
  isActive?: boolean
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export type LayoutVariant = 'vertical' | 'horizontal'
export type SidebarState = 'expanded' | 'collapsed'