// The one place that controls the site-wide announcement bar.
// Set `enabled: false` to remove the bar from every page; a new `campaign`
// shows the bar again to readers who closed an earlier one.
export const announcement = {
  enabled: true,
  campaign: 'marketplace-templates-2026-12',
  placement: 'announcement-bar',
  locales: {
    en: {
      text: 'App templates in Lazurio are now free.',
      linkText: 'Read more',
      href: 'https://lazurio.ai/blog/free-app-templates/?utm_source=documentation&utm_medium=announcement-bar&utm_campaign=marketplace-templates-2026-12',
      regionLabel: 'Announcement',
      closeLabel: 'Close announcement',
    },
    cs: {
      text: 'Šablony aplikací jsou v Lazuriu zdarma.',
      linkText: 'Přečtěte si víc',
      href: 'https://lazurio.ai/cs/blog/sablony-aplikaci-zdarma/?utm_source=documentation&utm_medium=announcement-bar&utm_campaign=marketplace-templates-2026-12',
      regionLabel: 'Oznámení',
      closeLabel: 'Zavřít oznámení',
    },
  },
} as const

export type AnnouncementLocale = keyof typeof announcement.locales
