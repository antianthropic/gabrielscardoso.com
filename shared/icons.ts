/**
 * Icons the client bundle must always ship. Anything referenced through a variable (an icon name
 * that comes from config or content) has to be listed here, because the bundler scan only sees
 * literal names in templates.
 */
export const appIcons = [
  'lucide:house',
  'lucide:user',
  'lucide:folder-kanban',
  'lucide:newspaper',
  'lucide:mail',
  'lucide:file-text',
  'lucide:id-card',
  'lucide:file-down',
  'lucide:file-code',
  'lucide:share-2',
  'lucide:check',
  'lucide:menu',
  'lucide:x',
  'lucide:languages',
  'lucide:github',
  'lucide:linkedin',
  'lucide:instagram',
  'lucide:message-square',
  'lucide:pencil-line',
  'lucide:external-link',
  'lucide:arrow-left',
  'lucide:arrow-right',
  'lucide:arrow-up-right',
  'lucide:chevron-down',
  'lucide:hash',
  'lucide:rss',
  'lucide:flask-conical',
  'lucide:bitcoin',
  'lucide:hexagon',
  'lucide:coins',
  'lucide:wallet',
  'logos:metamask-icon',
] as const
