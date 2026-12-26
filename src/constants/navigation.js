export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },

  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'IT Infrastructure', path: '/it-infrastructure/infrastructure' },
      { label: 'Networking Solutions', path: '/it-infrastructure/networking' },
      { label: 'IT Hardware Solutions & Support', path: '/it-infrastructure/hardware' },
      { label: 'Surveillance & Access Control Solutions', path: '/it-infrastructure/security' },
      { label: 'Software Licensing', path: '/it-infrastructure/licensing' },
      { label: 'Technical Support & AMC Services', path: '/it-infrastructure/support' },
      { label: 'Laptop / PC Repairing', path: '/it-infrastructure/laptop-repair' },
    ],
  },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_LINKS = {
  services: [
    { label: 'IT Infrastructure', path: '/it-infrastructure/infrastructure' },
    { label: 'Networking Solutions', path: '/it-infrastructure/networking' },
    { label: 'IT Hardware Solutions & Support', path: '/it-infrastructure/hardware' },
    { label: 'Surveillance & Access Control Solutions', path: '/it-infrastructure/security' },
    { label: 'Software Licensing', path: '/it-infrastructure/licensing' },
    { label: 'Technical Support & AMC Services', path: '/it-infrastructure/support' },
    { label: 'Laptop / PC Repairing', path: '/it-infrastructure/laptop-repair' },
  ],
  company: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Our Clients', path: '/clients' },
    { label: 'Contact Us', path: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
  ],
};
