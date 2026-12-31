import {
  Briefcase, GraduationCap, HeartPulse, Landmark, Laptop, Sprout, Users, Wallet, Wifi, Wrench, type LucideIcon,
} from 'lucide-react'

export type SceneName = 'village' | 'city' | 'farmer' | 'student' | 'woman' | 'entrepreneur'

export const DREAMS: { scene: SceneName; title: string; text: string; message: string }[] = [
  { scene: 'village', title: 'Village dreams', text: 'A young student studying under a streetlight, dreaming of becoming an engineer.', message: 'Your starting point does not decide your destination.' },
  { scene: 'city', title: 'City dreams', text: 'A young professional working hard to build a better future.', message: 'Success is not always visible. Every journey has struggles.' },
  { scene: 'farmer', title: 'Farmer dreams', text: 'A farmer working hard to provide a better life for the family.', message: 'Every society stands on the hard work of its people.' },
  { scene: 'student', title: 'Student dreams', text: 'A student preparing for examinations and searching for opportunities.', message: 'Your marks are part of your journey, not the complete definition of your potential.' },
  { scene: 'woman', title: 'Women’s dreams', text: 'A woman building her career, business and independent identity.', message: 'Every opportunity creates the possibility of another success story.' },
  { scene: 'entrepreneur', title: 'Entrepreneur dreams', text: 'Someone starting a business with a small idea and big courage.', message: 'Every great journey starts with one decision to begin.' },
]

/** The smile is what people say out loud. The story is what sits behind it. */
export const LIFE: { topic: string; smile: string; story: string }[] = [
  { topic: 'Unemployment', smile: '“Just taking a short break.”', story: 'Being unemployed does not mean being useless. A job is something you are looking for. It is not something you are.' },
  { topic: 'Education inequality', smile: '“I was never the studious type.”', story: 'Not everyone starts from the same place. But everyone deserves the opportunity to move forward.' },
  { topic: 'Financial difficulties', smile: '“I already ate, you go ahead.”', story: 'Money worries are heavy, and they are carried quietly. Needing help is not failure. Offering it without questions is love.' },
  { topic: 'Village and city opportunities', smile: '“It is nice here. Very peaceful.”', story: 'Some leave home to find work. Some stay and wait for work to arrive. Both miss someone at dinner, and both deserve a fair chance.' },
  { topic: 'Increasing competition', smile: '“There is always next year.”', story: 'Thousands sit the same exam for a few seats. Missing one is arithmetic, not a verdict on you.' },
  { topic: 'Technology transformation', smile: '“My grandson handles all that.”', story: 'Being educated is valuable. But being willing to learn is equally important, at sixteen and at sixty.' },
  { topic: 'AI and automation', smile: '“They say it will make things easier.”', story: 'Technology should create opportunities for people, not make us forget the human beings behind it.' },
  { topic: 'Work pressure', smile: '“Almost done, just five more minutes.”', story: 'Work will always ask for one more hour. The people at home rarely ask, they only notice. Rest is part of doing a job well.' },
  { topic: 'Family responsibilities', smile: '“I did not want to go anyway.”', story: 'Many people quietly set down a dream so that someone else could carry theirs. If that was you, it is not too late to pick yours up.' },
  { topic: 'Mental pressure and uncertainty', smile: '“I am fine.”', story: 'You can be strong and still be tired. Telling one person you trust, or a doctor, is not weakness. It is how healing usually starts.' },
  { topic: 'Building a better future', smile: '“We will manage, somehow.”', story: 'Progress is often invisible while you are inside it. One bill paid, one page read, one more try. It all counts.' },
]

export interface Bridge { topic: string; icon: LucideIcon; idea: string; village: string; city: string }
export const BRIDGES: Bridge[] = [
  { topic: 'Internet connectivity', icon: Wifi, idea: 'A dependable connection is the road that every other digital service travels on.', village: 'A shared connection at the school or service centre can serve a whole community.', city: 'Affordable data lets a student in a crowded room join the same class as everyone else.' },
  { topic: 'Digital education', icon: GraduationCap, idea: 'Good lessons can be shared without wearing out.', village: 'One screen and a good teacher bring science experiments to a school without a laboratory.', city: 'Children who fall behind can replay a lesson until it makes sense, without embarrassment.' },
  { topic: 'Online learning', icon: Laptop, idea: 'You can restart your education at any age, at any hour.', village: 'A young person can learn accounting or coding without paying for a room in a distant city.', city: 'Someone working full time can study after dinner and change careers step by step.' },
  { topic: 'Digital payments', icon: Wallet, idea: 'Money that moves safely, instantly and with a record.', village: 'Wages can arrive directly, and a small seller builds a payment history that supports a loan.', city: 'A street vendor gets paid by phone as easily as a department store does.' },
  { topic: 'Online job opportunities', icon: Briefcase, idea: 'More work can be found, and sometimes done, from anywhere.', village: 'Remote and freelance work can let people earn without leaving their family behind.', city: 'Verified listings and online interviews save the cost of travelling from office to office.' },
  { topic: 'Rural entrepreneurship', icon: Sprout, idea: 'Local skill can reach buyers who live far away.', village: 'A weaver, a beekeeper or a food producer can sell under their own name, at their own price.', city: 'Buyers get honest products and know who made them. City founders gain rural partners.' },
  { topic: 'Digital healthcare', icon: HeartPulse, idea: 'Earlier advice, fewer lost days.', village: 'A video consultation can tell a family whether a long journey to the hospital is needed today.', city: 'Older people living alone can get reminders, reports and follow-ups without another queue.' },
  { topic: 'Government digital services', icon: Landmark, idea: 'Your rights should not depend on who you know.', village: 'Certificates, pensions and applications can be handled at a nearby service centre.', city: 'Applying online and tracking the status saves a day off work.' },
  { topic: 'Skill development', icon: Wrench, idea: 'Practical training that leads to paid work.', village: 'Solar repair, tailoring or drone operation can be learned close to home and used there.', city: 'Short courses help workers move from shrinking jobs into growing ones.' },
  { topic: 'Women empowerment', icon: Users, idea: 'When a woman has her own phone, account and skills, her whole family has more choices.', village: 'Self-help groups can save, borrow and sell together, with clear digital records.', city: 'Flexible work and safe online networks make it easier to return after a career break.' },
]

export const THOUGHTS = [
  'Your village does not limit your dreams.',
  'Your city does not guarantee your success.',
  'Your education is a foundation. Your curiosity is your strength.',
  'Small steps can create extraordinary journeys.',
  'Never stop learning just because you have completed your education.',
  'Respect every profession. Every honest contribution matters.',
  'Being late to begin is still beginning.',
  'Help someone who cannot return the favour.',
  'A quiet day of effort is worth more than a loud day of plans.',
  'Compare yourself with last year, not with your neighbour.',
  'Asking a question takes one brave second. Not asking can take years.',
  'Somebody is where they are today because you once said a kind word.',
  'Rest is not the opposite of progress.',
  'Never judge someone’s potential by their current situation.',
  'The person who sweeps the road and the person who designs it both build the city.',
  'Failure is information. Use it, then let it go.',
]
