# Icon Assignments — Subtaskr

Use this table to define which icons (Lucide or custom) map to each UI element.  
- **Lucide Icon**: Provide the exact import name from `lucide-react`.  
- **Custom**: Specify the filename/path in `public/icons/` or `components/icons/`.  
- **Notes**: Add any usage details (size, state variants, theming).  

| UI Element / Action   | Icon Source | Icon Name / Path | Notes |
|-----------------------|-------------|------------------|-------|
| Dashboard / Home      | Lucide      | `layout-dashboard` | 24px, nav item |
| Project               | Lucide      | `folder`           | Used for project list. `folder-open` icon when active |
X| Task / Checklist      | Lucide      | `CheckSquare`     | Default task representation |
| Add Task              | Lucide      | `square-plus`      | Button for adding new task |
| Delete Task           | Lucide      | `trash-2`          | Confirm before destructive |
| Edit Task             | Lucide      | `square-pen`       | Makes title and description of task editable |
X| Mark Task Complete    | Lucide      | `Check`           | Green accent when completed |
| Indent Task           | Lucide      | `corner-down-right`| Indents task making it child of task above it |
| Outdent Task          | Lucide      | `corner-down-left` | Outdent task. Muted if task is already at outermost level |
| Break Down Task       | Custom      | `/icons/breakdown.svg` | Branch/tree metaphor |
| Promptify Task        | Lucide      | `Sparkles`       | Wand/sparkle style |
| Smart Summary         | Lucide      | `FileText`       | Export summary |
| Search                | Lucide      | `Search`         | Cmd+K palette, global search |
| Command Palette       | Lucide      | `Command`        | Trigger UI, ⌘ symbol |
| Settings              | Lucide      | `Settings`       | Gear icon |
| Theme Toggle          | Lucide      | `Sun`, `Moon`    | Swap based on theme |
| Success State         | Lucide      | `CheckCircle2`   | Green accent |
| Error State           | Lucide      | `XCircle`        | Red accent |
| Warning State         | Lucide      | `AlertTriangle`  | Orange accent |
| Loading / Processing  | Lucide      | `Loader2`        | Spinning animation |
| Upgrade / Pro Badge   | Lucide      | `Star`           | Accent highlight |
| Billing / Payment     | Lucide      | `CreditCard`     | Checkout screen |
| Help / Docs           | Lucide      | `BookOpen`       | Links to docs |
| Support / Contact     | Lucide      | `MessageCircle`  | Opens support modal |
| Keyboard Shortcuts    | Lucide      | `Keyboard`       | ⌘? overlay |

---

## Notes
- Default size: **24px** (icon buttons, nav).  
- Inherit color via `currentColor`.  
- For **custom icons**, store optimized SVGs in `/public/icons/` and create React wrappers in `components/icons/` if interactive.  
- Keep all imports consistent through `lucide-react`.  
