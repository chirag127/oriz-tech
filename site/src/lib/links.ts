// Links shown in the Tech header, sidebar, cards and footer. Paths are live oriz.in tool sites.
import { BracesIcon, CodeIcon, GlobeIcon, HashIcon, ShieldIcon, WrenchIcon } from 'lucide-react';

export const nav = [{ label: 'Tech', href: '/tech/' }];

export const devTools = [
  {
    title: 'Developer tools',
    group: 'build',
    href: '/tools/dev/',
    description: 'JSON, regex, JWT, Base64, cron, diff and more, in your browser.',
    icon: CodeIcon,
  },
  {
    title: 'Developer multitool',
    group: 'build',
    href: '/tools/web-dev-dev/',
    description: 'Many small encode, decode and format tools on one page.',
    icon: WrenchIcon,
  },
  {
    title: 'JSON formatter',
    group: 'build',
    href: '/tools/web-dev-json/',
    description: 'Format, validate and convert JSON without uploading it.',
    icon: BracesIcon,
  },
  {
    title: 'Web tools',
    group: 'web',
    href: '/tools/web/',
    description: 'Meta tags, Open Graph preview, robots.txt, sitemap and UTM links.',
    icon: GlobeIcon,
  },
  {
    title: 'Security tools',
    group: 'security',
    href: '/tools/security/',
    description: 'Password generator, strength check, AES encrypt and TOTP codes.',
    icon: ShieldIcon,
  },
  {
    title: 'Hash generator',
    group: 'security',
    href: '/tools/security-hash/',
    description: 'Make SHA and other hashes of text or files on your device.',
    icon: HashIcon,
  },
];

export const techLinks = [{ label: 'All tools', href: '/tools/' }];
