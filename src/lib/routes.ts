export interface RouteInfo { path: string; label: string; title: string; description: string }

/** Every page, in navigation order. Home is always first and is the default. */
export const ROUTES: RouteInfo[] = [
  { path: '/', label: 'Home', title: '2027: One World, One Future', description: 'A New Year celebration of dreams, people, technology and humanity, for everyone, from every village and city.' },
  { path: '/reality', label: 'Reality', title: 'Behind every smile', description: 'Honest, hopeful words about unemployment, money, pressure, education and the reality of working life.' },
  { path: '/professions', label: 'Professions', title: '2027 for every profession', description: 'Personal New Year wishes for farmers, teachers, students, doctors, drivers, engineers, parents and many more.' },
  { path: '/technology', label: 'Technology', title: 'The future of technology', description: 'Eighteen technologies explained simply: what they do, why they matter and how to start learning.' },
  { path: '/hiring', label: 'Hiring', title: 'A message for HR and employers', description: 'Behind every resume, there is a human story. A New Year letter to people who hire.' },
  { path: '/wishes', label: 'Wishes', title: 'Write a 2027 wish', description: 'Create a personal New Year wish in English, Hindi or Hinglish, then share it or save it as a card.' },
  { path: '/command-center', label: 'Command Center', title: 'Make 2027 your year', description: 'Set personal goals for 2027 and track your progress. Everything stays in your browser.' },
  { path: '/celebrate', label: 'Celebrate', title: 'Celebrate 2027', description: 'Fireworks, confetti, music and a message for everyone who is still trying.' },
]
export const NAV = ROUTES.slice(1)
