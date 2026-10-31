'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, ChevronRight, FileCode2, FileJson, FileText, Folder, GitBranch, Mail, Menu, Search, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { profile } from '@/lib/portfolio-data'
import { files, initialTabs, openFileTab, resolveFile, type WorkspaceFile } from './files'
import { Contact, WorkspaceView } from './views'

function FileIcon({ kind }: { kind: WorkspaceFile['kind'] }) {
  if (kind === 'python') return <FileCode2 size={14} className="file-icon python-icon" aria-hidden="true" />
  if (kind === 'json') return <FileJson size={14} className="file-icon json-icon" aria-hidden="true" />
  return <FileText size={14} className="file-icon markdown-icon" aria-hidden="true" />
}

export function Workspace() {
  const [active, setActive] = useState('readme')
  const [openTabs, setOpenTabs] = useState(initialTabs)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const scrollRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const explorerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const activeRef = useRef('readme')
  const scrollPositions = useRef<Record<string, number>>({})
  const focusAfterNavigation = useRef<'content' | 'tab' | null>(null)
  const activeFile = files.find(file => file.id === active)!
  const normalizedQuery = query.trim().toLowerCase()
  const filteredFiles = files.filter(file => `${file.label} ${file.filename} ${file.folder ?? ''}`.toLowerCase().includes(normalizedQuery))

  const activate = useCallback((id: string, focus: 'content' | 'tab' | null = 'content', updateHistory = true) => {
    const resolved = resolveFile(id)
    if (resolved !== activeRef.current) {
      scrollPositions.current[activeRef.current] = scrollRef.current?.scrollTop ?? 0
    }
    focusAfterNavigation.current = focus
    if (updateHistory && window.location.hash !== `#${resolved}`) {
      window.history.pushState(null, '', `#${resolved}`)
    }
    const previousActive = activeRef.current
    activeRef.current = resolved
    setOpenTabs(tabs => openFileTab(tabs, resolved, previousActive))
    setActive(resolved)
    setMobileOpen(false)
    // Selecting an already active file still closes the drawer and restores focus.
    if (focus === 'content') requestAnimationFrame(() => panelRef.current?.focus({ preventScroll: true }))
  }, [])

  useEffect(() => {
    const sync = () => activate(window.location.hash, null, false)
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [activate])

  useLayoutEffect(() => {
    document.title = active === 'readme' ? 'Amr Ahmed — AI Engineer' : `${activeFile.label} — Amr Ahmed`
    if (scrollRef.current) scrollRef.current.scrollTop = scrollPositions.current[active] ?? 0
    const tab = document.getElementById(`tab-${active}`)
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    if (focusAfterNavigation.current === 'tab') tab?.focus({ preventScroll: true })
    else if (focusAfterNavigation.current === 'content') panelRef.current?.focus({ preventScroll: true })
    focusAfterNavigation.current = null
  }, [active, activeFile.label, openTabs])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 761px)')
    const onChange = () => { if (media.matches) setMobileOpen(false) }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    closeRef.current?.focus()
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        requestAnimationFrame(() => toggleRef.current?.focus())
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(explorerRef.current?.querySelectorAll<HTMLElement>('button, a[href], input, summary') ?? []).filter(element => element.getClientRects().length > 0)
        const first = focusable[0], last = focusable[focusable.length-1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const closeExplorer = () => {
    setMobileOpen(false)
    requestAnimationFrame(() => toggleRef.current?.focus())
  }

  function closeTab(id: string) {
    scrollPositions.current[activeRef.current] = scrollRef.current?.scrollTop ?? 0
    const index = openTabs.indexOf(id)
    const nextTabs = openTabs.filter(tab => tab !== id)
    if (nextTabs.length === 0) nextTabs.push('readme')
    if (id === active) activate(nextTabs[Math.min(index, nextTabs.length-1)], 'tab')
    else focusAfterNavigation.current = 'tab'
    setOpenTabs(nextTabs)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const index = openTabs.indexOf(id)
    let next: number | undefined
    if (event.key === 'ArrowRight') next = (index+1)%openTabs.length
    if (event.key === 'ArrowLeft') next = (index+openTabs.length-1)%openTabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = openTabs.length-1
    if (event.key === 'Delete') { event.preventDefault(); closeTab(id); return }
    if (next !== undefined) { event.preventDefault(); activate(openTabs[next], 'tab') }
  }

  function explorerFile(file: WorkspaceFile) {
    return <a href={`#${file.id}`} key={file.id} title={file.label} aria-label={file.label} aria-current={active === file.id ? 'page' : undefined} className={`explorer-file ${active === file.id ? 'is-active' : ''}`} onClick={event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); activate(file.id) }
    }}><FileIcon kind={file.kind} /><span>{file.navigationLabel ?? file.label}</span>{file.id === 'readme' && <span className="file-home-indicator" aria-hidden="true">●</span>}</a>
  }

  const projectFolderIndex = files.findIndex(file => file.folder === 'projects')
  const topFiles = files.slice(0, projectFolderIndex)
  const bottomFiles = files.slice(projectFolderIndex).filter(file => !file.folder)

  return <div className={`workspace-shell ${mobileOpen ? 'explorer-is-open' : ''}`}>
    <a href="#workspace-panel" className="skip-link" onClick={event => { event.preventDefault(); panelRef.current?.focus() }}>Skip to content</a>
    <header className="workspace-titlebar"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><a href="#readme" className="window-title" onClick={event=>{event.preventDefault();activate('readme')}}>Amr Ahmed <span>/</span> Portfolio</a></header>
    <div className="workspace-layout">
      {mobileOpen && <button type="button" className="explorer-backdrop" aria-label="Close explorer" tabIndex={-1} onClick={closeExplorer} />}
      <aside id="portfolio-explorer" ref={explorerRef} className="explorer" aria-label="Portfolio explorer" role={mobileOpen ? 'dialog' : undefined} aria-modal={mobileOpen ? true : undefined}>
        <div className="explorer-heading"><span>EXPLORER</span><span className="explorer-ellipsis" aria-hidden="true">···</span><button className="explorer-close" ref={closeRef} type="button" aria-label="Close explorer" onClick={closeExplorer}><X size={17} /></button></div>
        <div className="explorer-search"><Search size={13} aria-hidden="true" /><input ref={searchRef} type="search" value={query} onChange={event=>setQuery(event.target.value)} aria-label="Find a portfolio section" placeholder="Find a section…" />{query && <button type="button" aria-label="Clear file search" onClick={()=>{setQuery('');searchRef.current?.focus()}}><X size={12} /></button>}</div>
        <nav className="explorer-navigation" aria-label="Portfolio sections"><div className="explorer-root"><ChevronDown size={12} />AMR AHMED</div>{normalizedQuery ? <div className="explorer-search-results"><p className="search-result-count" role="status">{filteredFiles.length} {filteredFiles.length === 1 ? 'result' : 'results'} found</p>{filteredFiles.map(explorerFile)}{filteredFiles.length === 0 && <p className="search-empty">Try “research”, “projects”, or “contact”.</p>}</div> : <>{topFiles.map(explorerFile)}{['projects'].map(folder => <details className="explorer-folder" key={folder} open><summary><ChevronRight size={12} className="folder-chevron" /><Folder size={14} /><span>Projects</span><span className="folder-count">{files.filter(file=>file.folder===folder).length}</span></summary><div className="folder-files">{files.filter(file=>file.folder===folder).map(explorerFile)}</div></details>)}{bottomFiles.map(explorerFile)}</>}</nav>
        <div className="explorer-footer"><div className="explorer-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={15} /></a><span>Cairo, Egypt</span></div><span className="availability"><i />Open to opportunities</span></div>
      </aside>
      <div className={`editor ${active === 'readme' ? 'editor-readme' : ''}`} inert={mobileOpen}>
        <div className="editor-toolbar"><button type="button" className="explorer-toggle" ref={toggleRef} onClick={()=>setMobileOpen(true)} aria-label="Open explorer" aria-controls="portfolio-explorer" aria-expanded={mobileOpen}><Menu size={18} /></button><div className="editor-tabs" role="tablist" aria-label="Open portfolio files">{openTabs.map(id => {
          const file = files.find(item=>item.id===id)!
          return <div className={`editor-tab ${id === active ? 'is-active' : ''}`} role="presentation" key={id}><button type="button" role="tab" id={`tab-${id}`} aria-label={file.label} aria-selected={id === active} aria-controls="workspace-panel" tabIndex={id === active ? 0 : -1} onClick={()=>activate(id,'tab')} onKeyDown={event=>onTabKeyDown(event,id)}><FileIcon kind={file.kind} /><span>{file.navigationLabel ?? file.label}</span></button><button className="close-tab" type="button" aria-label={`Close ${file.label} tab`} tabIndex={id === active ? 0 : -1} onClick={()=>closeTab(id)}><X size={11} /></button></div>
        })}</div></div>
        <div className="editor-breadcrumb"><div><button type="button" onClick={()=>activate('readme')}>Portfolio</button><ChevronRight size={11} />{activeFile.folder && <><span>Projects</span><ChevronRight size={11} /></>}<span>{activeFile.navigationLabel ?? activeFile.label}</span></div></div>
        <main className="editor-scroll" ref={scrollRef} id="workspace-content"><div className="document-container"><div id="workspace-panel" className="document-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} ref={panelRef}><div hidden={active !== 'contact'}><Contact /></div>{active !== 'contact' && <WorkspaceView id={active} navigate={activate} />}</div><footer className="document-footer"><span>Amr Ahmed — AI Engineer</span><span>“The best way to predict the future is to build it.”</span></footer></div></main>
      </div>
    </div>
    <footer className="workspace-statusbar"><div><GitBranch size={12} /><span>main</span><span className="status-detail"><Check size={12} />All systems curious</span></div><div><span className="availability"><i />Open to opportunities</span><span className="status-detail">UTF-8</span><span className="status-detail">{activeFile.kind === 'python' ? 'Python' : activeFile.kind === 'json' ? 'JSON' : 'Markdown'}</span><a href={`mailto:${profile.email}`} aria-label="Email Amr"><ArrowUpRight size={12} /></a></div></footer>
  </div>
}
