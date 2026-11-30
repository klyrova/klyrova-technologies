export const siteConfig = {
  name: 'KLYROVA Technologies',
  shortName: 'KLYROVA',
  tagline: 'Technology that moves ideas forward.',
  closingMessage: 'Where Innovation Meets Intelligence.',
  positioning: 'A Digital Engineering & Intelligent Solutions Company.',
  description:
    'We design and build websites, custom software, AI-powered applications, and business process automation that solve real-world problems.',
  logoPath: '/assets/aistudio/KLYROVA_Technologies_Logo_dfc2ea59.png',
  contact: {
    email: 'contact@klyrovatech.com',
    whatsappNumberDisplay: '+91 90329 26925',
    whatsappLink:
      'https://wa.me/919032926925?text=Hello%20KLYROVA%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    phones: [
      {
        display: '+91 90329 26925',
        tel: 'tel:+919032926925',
        whatsappLink:
          'https://wa.me/919032926925?text=Hello%20KLYROVA%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.',
      },
      {
        display: '+91 94415 50186',
        tel: 'tel:+919441550186',
        whatsappLink:
          'https://wa.me/919441550186?text=Hello%20KLYROVA%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.',
      },
    ],
    responseCommitment: 'We respond to all enquiries within 1 business day.',
    timezone: 'IST (UTC+5:30) — Serving clients remotely worldwide',
    github: 'https://github.com/klyrova-technologies',
    instagram: 'https://instagram.com/klyrova.technologies',
  },
  navLinks: [
    { label: 'Services', to: '/services' },
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  footerLinks: {
    explore: [
      { label: 'Services', to: '/services' },
      { label: 'Selected Work', to: '/work' },
      { label: 'About Our Work', to: '/about' },
      { label: 'Contact & Support', to: '/contact' },
    ],
    legal: [
      { label: 'Security & Privacy', to: '/security' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
} as const;
