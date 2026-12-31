export type ArtName = 'ai' | 'competition' | 'paradox' | 'layoffs' | 'struggles' | 'skills'

export interface Reality {
  art: ArtName
  title: string
  teaser: string
  headline: string
  message: string
  carry: string
}

export const REALITIES: Reality[] = [
  { art: 'ai', title: 'AI Revolution', teaser: 'The editor finishes your sentence now. So what is left for you to say?', headline: 'It writes the code. You decide what is worth writing.', message: 'AI drafts functions, tests and documentation in seconds. It does not sit with a confused customer, own the outage, or know which feature should never ship. Judgement has become the job.', carry: 'Learn the tool well enough to disagree with it.' },
  { art: 'competition', title: 'Job Competition', teaser: 'Hundreds of applicants. One opening.', headline: 'You are not competing with everyone.', message: 'The crowd is real, and so is the shifting list of requirements. But most applications look alike. One real project, explained clearly, is remembered.', carry: 'Be specific. It is rarer than being brilliant.' },
  { art: 'paradox', title: 'Experience Paradox', teaser: 'You need experience to get experience.', headline: 'Everyone senior was once a risk someone took.', message: 'Freshers are asked for years they had no chance to earn. If you are stuck in that loop, it is the loop that is broken, not you.', carry: 'If you can open a door this year, open one.' },
  { art: 'layoffs', title: 'Layoffs', teaser: 'A calendar invite with no agenda. A laptop that stops signing in.', headline: 'A role was removed. Your ability was not.', message: 'Restructuring is decided in spreadsheets and felt at kitchen tables. It says something about a budget and nothing about your worth. What you learned leaves with you, and so do the people who will vouch for you.', carry: 'Message one former colleague today. Ask how they really are.' },
  { art: 'struggles', title: 'Developer Struggles', teaser: 'Users see one button. You remember the three weeks underneath it.', headline: 'The best work is often invisible.', message: 'The 2 a.m. fix. The migration nobody noticed. The feature deleted because it was not right. Products feel simple because someone carried the complexity for everyone else.', carry: 'Say thank you to someone whose work never breaks.' },
  { art: 'skills', title: 'Future Skills', teaser: 'The framework you know today has an expiry date. You do not.', headline: 'Learning is the one skill that compounds.', message: 'Tools change every few years. Clear thinking, clear writing and the nerve to be a beginner again keep paying. Twenty steady minutes a day beats one heroic weekend.', carry: 'Pick one thing to be bad at in January.' },
]
