import { SocialLink } from '@/types/social';
import {Github, Linkedin, Twitter, Instagram, Code} from 'lucide-react';


export const socialLinks: SocialLink[] = [
  {
    href: 'https://github.com/RamanUCD',
    label: 'GitHub',
    icon: Github,
    colorClass: 'text-gray-900 hover:text-black',
  },
  {
    href: 'https://www.linkedin.com/in/raman-470ba0221/',
    label: 'LinkedIn',
    icon: Linkedin,
    colorClass: 'text-blue-700 hover:text-blue-900',
  },
  {
    href: 'https://x.com/raman130425?s=21',
    label: 'Twitter',
    icon: Twitter,
    colorClass: 'text-sky-500 hover:text-sky-700',
  },
  {
    href: 'https://www.instagram.com/r_t_s______07/',
    label: 'Instagram',
    icon: Instagram,
    colorClass: 'text-pink-600 hover:text-pink-800',
  },
];
