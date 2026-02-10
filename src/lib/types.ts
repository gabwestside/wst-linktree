import type { LucideIcon } from 'lucide-react'

export type Contact = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type Pix =
  {
    key: string;
    qrImage?: string;
  };


export type Profile = {
  name: string;
  role: string;
  bio: string;
  cover: string;
  avatar: string;
  contacts: Contact[];
  pix: Pix;
};

export type Brand = {
  base: string
  dark: string
  headerFrom: string
  headerTo: string
}
