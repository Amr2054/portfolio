import { projects } from '@/lib/portfolio-data'

export type WorkspaceFile = {
  id: string
  filename: string
  label: string
  navigationLabel?: string
  folder?: string
  kind: 'markdown' | 'python' | 'json'
}

const projectLabels: Record<string, string> = {
  'cardiac-mri': 'Cardiac MRI Synthesis',
  volleyball: 'Volleyball Recognition',
  'unetr-lora': 'UNETR++ Adaptation',
  docuquery: 'DocuQuery',
  cancerscope: 'CancerScope',
  football: 'Football Retrieval',
}

export const files: WorkspaceFile[] = [
  { id: 'readme', filename: 'README.md', label: 'README', kind: 'markdown' },
  { id: 'education', filename: 'education.md', label: 'Education', kind: 'markdown' },
  { id: 'research-experience', filename: 'research-experience.md', label: 'Research Experience', kind: 'markdown' },
  { id: 'professional-experience', filename: 'professional-experience.md', label: 'Professional Experience', kind: 'markdown' },
  { id: 'publications', filename: 'publications.md', label: 'Publications', kind: 'markdown' },
  { id: 'projects', filename: 'all-projects.md', label: 'All Projects', folder: 'projects', kind: 'markdown' },
  ...projects.map((project): WorkspaceFile => ({ id: project.id, filename: project.filename, label: project.title, navigationLabel: projectLabels[project.id], folder: 'projects', kind: 'python' })),
  { id: 'skills', filename: 'skills.json', label: 'Skills', kind: 'json' },
  { id: 'certificates', filename: 'certificates.md', label: 'Certificates', kind: 'markdown' },
  { id: 'contact', filename: 'contact.md', label: 'Contact', kind: 'markdown' },
]

export const initialTabs = ['readme']
export const MAX_OPEN_TABS = 5

/** Reuse the active slot once the tab bar reaches its limit. */
export function openFileTab(tabs: string[], id: string, activeId: string): string[] {
  if (tabs.includes(id)) return tabs
  if (tabs.length < MAX_OPEN_TABS) return [...tabs, id]
  const index = tabs.indexOf(activeId)
  return tabs.map((tab, i) => i === (index < 0 ? tabs.length - 1 : index) ? id : tab)
}

// Preserve links shared from the original portfolio and design previews.
const aliases: Record<string, string> = {
  hero: 'readme', home: 'readme', experience: 'professional-experience', research: 'research-experience', 'research-interests': 'research-experience', about: 'readme', resume: 'readme',
  'project-0': 'volleyball', 'project-1': 'unetr-lora', 'project-2': 'docuquery',
  'project-3': 'cancerscope', 'project-4': 'football',
}

export function resolveFile(hash: string): string {
  const id = hash.replace(/^#/, '')
  const resolved = aliases[id] ?? id
  return files.some(file => file.id === resolved) ? resolved : 'readme'
}
