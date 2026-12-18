/// A person who leads or maintains Vex.
export type Member = {
  slug: string;
  name: string;
  handle: string;
  role: string;
  summary: string;
  avatar: string;
  links: { label: string; href: string }[];
};

/// The core team, in display order.
export const team: Member[] = [
  {
    slug: 'irshad',
    name: 'Irshad',
    handle: 'irshadio',
    role: 'Creator and lead maintainer',
    summary: 'I build mobile apps, and I started Vex to make writing them simpler and faster.',
    avatar: 'https://github.com/irshadio.png?size=400',
    links: [
      { label: 'GitHub', href: 'https://github.com/irshadio' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/irshad1212' },
    ],
  },
];

/// The project's public contact addresses.
export const contacts = [
  { label: 'General', email: 'hello@vexlang.org' },
  { label: 'Security', email: 'security@vexlang.org' },
  { label: 'Code of conduct', email: 'conduct@vexlang.org' },
];
