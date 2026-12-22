/// A team member's place in the project, as GOVERNANCE.md defines it.
export type Status = 'lead' | 'maintainer' | 'core' | 'emeritus';

/// A person on the Vex team.
export type Member = {
  slug: string;
  name: string;
  handle: string;
  role: string;
  status: Status;
  /// The part of the project the member looks after, such as the runtime or the docs.
  area?: string;
  summary?: string;
  avatar: string;
  links: { label: string; href: string }[];
  /// A page of the member's own on this site.
  story?: string;
};

/// The team, in display order within each status.
export const team: Member[] = [
  {
    slug: 'irshad',
    name: 'Irshad',
    handle: 'irshadio',
    role: 'Creator and lead maintainer',
    status: 'lead',
    summary: 'I build mobile apps, and I started Vex to make writing them simpler and faster.',
    avatar: 'https://github.com/irshadio.png?size=400',
    links: [
      { label: 'GitHub', href: 'https://github.com/irshadio' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/irshad1212' },
    ],
    story: '/team/irshad',
  },
];

/// The project's public contact addresses.
export const contacts = [
  { label: 'General', email: 'hello@vexlang.org' },
  { label: 'Security', email: 'security@vexlang.org' },
  { label: 'Code of conduct', email: 'conduct@vexlang.org' },
];
