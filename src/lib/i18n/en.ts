export const en = {
  // Navigation
  'nav.home': 'Home',
  'nav.topics': 'Topics',
  'nav.review': 'Daily Review',
  'nav.graph': 'Graph',
  'nav.stories': 'Stories',
  'nav.settings': 'Settings',

  // Dashboard
  'dashboard.greeting.morning': 'Good morning',
  'dashboard.greeting.afternoon': 'Good afternoon',
  'dashboard.greeting.evening': 'Good evening',
  'dashboard.stats.topics': 'Topics Studied',
  'dashboard.stats.due': 'Cards Due',
  'dashboard.stats.streak': 'Day Streak',
  'dashboard.stats.connections': 'Connections',
  'dashboard.cta.review': 'Start Review',
  'dashboard.cta.caught_up': 'All caught up! Browse topics',
  'dashboard.heatmap.title': 'Study Activity',
  'dashboard.recent.title': 'Due for Review',

  // Topics
  'topics.title': 'The Catalogue',
  'topics.search': 'Search topics...',
  'topics.filter.all': 'All',
  'topics.empty': 'No topics found. Try a different search.',

  // Topic Detail
  'topic.tab.note': 'Note',
  'topic.tab.lesson': 'Lesson',
  'topic.tab.mindmap': 'Mindmap',
  'topic.tab.flashcards': 'Flashcards',
  'topic.tab.story': 'Story',
  'topic.tab.teachback': 'Teach Back',
  'topic.toc.title': 'On this page',
  'topic.toc.connections': 'Connected Topics',

  // Review
  'review.title': 'Daily Review',
  'review.show_answer': 'Show Answer',
  'review.dont_know': "I don't know",
  'review.difficulty_note': 'This difficulty is by design',
  'review.complete': 'Session Complete!',
  'review.back_home': 'Back to Home',
  'review.cards_reviewed': 'Cards reviewed',
  'review.accuracy': 'Accuracy',
  'review.time': 'Time',
  'review.empty': 'All caught up! No cards due for review.',

  // Ratings
  'rating.again': 'Again',
  'rating.hard': 'Hard',
  'rating.good': 'Good',
  'rating.easy': 'Easy',

  // Settings
  'settings.title': 'The Workshop',
  'settings.appearance': 'Appearance',
  'settings.language': 'Language',
  'settings.ai_api': 'AI & API',
  'settings.review_prefs': 'Review',
  'settings.theme': 'Theme',
  'settings.theme.dark': 'Dark',
  'settings.theme.light': 'Light',
  'settings.theme.system': 'System',
  'settings.providers.title': 'AI Providers (BYOK)',
  'settings.providers.note': 'Keys are encrypted and stored server-side. Never sent to client.',
  'settings.providers.connected': 'Connected',
  'settings.providers.not_configured': 'Not configured',

  // Components
  'component.why_prompt.label': 'Elaborative Interrogation',
  'component.why_prompt.reveal': 'Reveal Answer',
  'component.teach_back.label': 'Feynman Technique',
  'component.teach_back.submit': 'Submit for Review',
  'component.quiz.check': 'Check Answer',
  'component.flashcard.show': 'Show Answer',
  'component.flashcard.empty': 'No flashcards available.',
  'component.code.run': 'Run',
  'component.code.copy': 'Copy',
} as const;

export type TranslationKey = keyof typeof en;
