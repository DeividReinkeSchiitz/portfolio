export interface IconConfig {
  src: string;
  className: string;
}

export interface FloatingIconsProps {
  icons: readonly IconConfig[];
}

export interface PageHeaderProps {
  description?: string;
  title: string;
  icons?: readonly IconConfig[];
}
