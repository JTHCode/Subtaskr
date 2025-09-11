'use client'

import { useState, useEffect } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { useTheme } from '@/components/providers/ThemeProvider'

interface CommandKProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandK({ open, onOpenChange }: CommandKProps) {
  const { theme, setTheme } = useTheme()
  const [search, setSearch] = useState('')

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onOpenChange(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onOpenChange])

  const commands = [
    {
      group: 'Navigation',
      items: [
        { label: 'Go to Dashboard', shortcut: '⌘B', action: () => console.log('Dashboard') },
        { label: 'Open Project Search', shortcut: '⌘O', action: () => console.log('Project Search') },
      ]
    },
    {
      group: 'Projects',
      items: [
        { label: 'Create New Project', shortcut: '⌘N', action: () => console.log('New Project') },
        { label: 'Smart Summary', shortcut: '⌘⇧S', action: () => console.log('Smart Summary') },
      ]
    },
    {
      group: 'Tasks',
      items: [
        { label: 'Create New Task', shortcut: 'Enter', action: () => console.log('New Task') },
        { label: 'Break Down Task', shortcut: '⌘D', action: () => console.log('Break Down') },
        { label: 'Promptify Task', shortcut: '⌘P', action: () => console.log('Promptify') },
        { label: 'Mark Complete', shortcut: '⌘Enter', action: () => console.log('Complete') },
      ]
    },
    {
      group: 'Editing',
      items: [
        { label: 'Undo', shortcut: '⌘Z', action: () => console.log('Undo') },
        { label: 'Redo', shortcut: '⌘⇧Z', action: () => console.log('Redo') },
        { label: 'Copy Task', shortcut: '⌘C', action: () => console.log('Copy') },
        { label: 'Paste Task', shortcut: '⌘V', action: () => console.log('Paste') },
      ]
    },
    {
      group: 'Appearance',
      items: [
        { 
          label: 'Toggle Theme', 
          shortcut: '⌘T', 
          action: () => setTheme(theme === 'light' ? 'dark' : 'light') 
        },
      ]
    }
  ]

  const filteredCommands = commands.map(group => ({
    ...group,
    items: group.items.filter(item => 
      item.label.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(group => group.items.length > 0)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <Command className="rounded-lg border shadow-md">
          <CommandInput 
            placeholder="Type a command or search..." 
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {filteredCommands.map((group) => (
              <CommandGroup key={group.group} heading={group.group}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.label}
                    onSelect={() => {
                      item.action()
                      onOpenChange(false)
                    }}
                    className="flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <Badge variant="secondary" className="ml-2">
                      {item.shortcut}
                    </Badge>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
