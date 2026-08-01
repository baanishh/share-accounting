// Basic object types
export type ArrayObject = { [key: string]: unknown }[];
export type ObjectArray = { [key: string]: unknown[] };
export type ObjectType = { [key: string]: string | number };

// Request body
export type JsonDataType = {
  [key: string]: string | number | boolean | object | Blob | Date | null;
};

// Simple reusable response types
export type ApiResponse<T = ObjectType> = {
  status: boolean;
  message?: string;
  data?: T;
};

// Common response shortcuts
export type ListResponse<T> = ApiResponse<T[]>;
export type SingleResponse<T> = ApiResponse<T>;
export type BlobResponse = Blob | false;

export interface SidebarBadge {
  content: string | number;
  variant?: "default" | "live" | "warning";
}

export interface SidebarItemType {
  id?: string;
  label: string;
  href?: string;
  icon?: string;
  badge?: SidebarBadge;
  count?: number;
  onClick?: () => void;
}

export interface SidebarSectionType {
  id?: string;
  title?: string;
  items: SidebarItemType[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

export interface SidebarFooter {
  name?: string;
  email?: string;
  avatar?: string;
}

export interface SidebarConfig {
  header: {
    title: string;
    logo?: string;
  };
  sections: SidebarSectionType[];
  footer?: SidebarFooter;
}

export interface SidebarProps {
  className?: string;
  defaultCollapsed?: boolean;
  onCollapse?: (isCollapsed: boolean) => void;
}

export interface SidebarNavProps {
  sections: SidebarSectionType[];
  isCollapsed: boolean;
}

export interface SidebarSectionProps {
  section: SidebarSectionType;
  isCollapsed: boolean;
}

export interface SidebarItemProps {
  item: SidebarItemType;
  isCollapsed: boolean;
}
