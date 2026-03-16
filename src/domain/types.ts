export type TabId = 'about' | 'experience' | 'skills' | 'contact'

export interface Tab {
  id: TabId
  label: string
}

export interface Developer {
  name: string
  title: string
  bio: string
  photoUrl: string
}

export interface ProfessionalEntry {
  id: string
  company: string
  title: string
  period: string
  description: string
}

export interface Skill {
  name: string
}

export interface SkillGroup {
  id: string
  label: string
  skills: Skill[]
}

export type ContactLinkType = 'whatsapp' | 'email' | 'github' | 'linkedin'

export interface ContactLink {
  id: string
  type: ContactLinkType
  label: string
  href: string
}

export interface PortfolioData {
  developer: Developer
  tabs: Tab[]
  experience: ProfessionalEntry[]
  skillGroups: SkillGroup[]
  contactLinks: ContactLink[]
}
