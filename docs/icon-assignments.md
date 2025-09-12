# Icon Assignments

This document defines the icon mappings for Subtaskr’s UI. Cursor AI should use these assignments consistently when implementing or updating interface components.  

| UI Element / Action   | Icon Source |         Icon Name / Path        | Notes                                |
|-----------------------|-------------|---------------------------------|--------------------------------------|
| Submit / Send         | Lucide      | `send-horizontal`               | Submit / send icon button |
| Dashboard / Home      | Lucide      | `layout-dashboard`              | Nav item |
| Project               | Lucide      | `folder`                        | Used for project list. `folder-open` icon when active |
| Expand Side bar       | Lucide      | `arrow-right-from-line`         | Expands the left-side side bar |
| Add Task              | Lucide      | `square-plus`                   | Button for adding new task |
| Delete Task           | Lucide      | `trash-2`                       | Confirm before destructive |
| Edit Task             | Lucide      | `square-pen`                    | Makes title and description of task editable |
| Add Sub-Task          | Lucide      | `arrow-down-from-line`          | Bring up modal to add sub-task under current task |
| Minimize Task         | Lucide      | `chevron-up`                    | Minimizes task so that only the title is shown |
| Expand Task           | Lucide      | `chevron-down`                  | Maximizes task |
| Expand Task Options   | Lucide      | `chevron-left`                  | Expands task options, reveals icons: Edit Task, Break Down Task, Promptify Task |
| Hide Task Options     | Lucide      | `chevron-right`                 | Hides task options |
| Indent Task           | Lucide      | `corner-down-right`             | Indents task making it child of task above it |
| Outdent Task          | Lucide      | `corner-down-left`              | Outdent task. Muted if task is already at outermost level |
| Break Down Task       | Custom      | `panel-top-bottom-dashed`       | Decompose task into sub task|
| Promptify Task        | Lucide      | `wand-sparkles`                 | Wand/sparkle style |
| Smart Summary         | Lucide      | `scroll-text`                   | AI Generates project summary |
| Search                | Lucide      | `search`                        | Cmd+K palette, global search |
| Settings              | Lucide      | `settings`                      | Gear icon |
| Error State           | Lucide      | `XCircle`                       | Danger accent |
| Warning State         | Lucide      | `bug`                           | Warning accent |
| Upgrade / Pro Badge   | Lucide      | `star`                          | Accent highlight |
| Billing / Payment     | Lucide      | `credit-card`                   | Checkout screen |
| Help / Docs           | Lucide      | `book-open`                     | Links to help/tutorial page |
| Support / Contact     | Lucide      | `message-circle-question-mark`  | Opens support email contact modal |
| Keyboard Shortcuts    | Lucide      | `keyboard`                      | Opens shortcut support modal |

---

## Notes
- Default size: **24px** (icon buttons, nav).  
- Inherit color via `currentColor`.  
- For **custom icons**, store optimized SVGs in `/public/icons/` and create React wrappers in `components/icons/` if interactive.  
- Keep all imports consistent through `lucide-react`.  
