import type { TranslationKey } from './en';

export const vi: Record<TranslationKey, string> = {
  // Navigation
  'nav.home': 'Trang chủ',
  'nav.topics': 'Chủ đề',
  'nav.review': 'Ôn tập',
  'nav.graph': 'Biểu đồ',
  'nav.stories': 'Câu chuyện',
  'nav.settings': 'Cài đặt',

  // Dashboard
  'dashboard.greeting.morning': 'Chào buổi sáng',
  'dashboard.greeting.afternoon': 'Chào buổi chiều',
  'dashboard.greeting.evening': 'Chào buổi tối',
  'dashboard.stats.topics': 'Chủ đề đã học',
  'dashboard.stats.due': 'Thẻ cần ôn',
  'dashboard.stats.streak': 'Chuỗi ngày',
  'dashboard.stats.connections': 'Kết nối',
  'dashboard.cta.review': 'Bắt đầu ôn tập',
  'dashboard.cta.caught_up': 'Đã ôn xong! Khám phá chủ đề',
  'dashboard.heatmap.title': 'Hoạt động học tập',
  'dashboard.recent.title': 'Cần ôn tập',

  // Topics
  'topics.title': 'Thư viện',
  'topics.search': 'Tìm kiếm chủ đề...',
  'topics.filter.all': 'Tất cả',
  'topics.empty': 'Không tìm thấy chủ đề. Thử tìm kiếm khác.',

  // Topic Detail
  'topic.tab.note': 'Ghi chú',
  'topic.tab.lesson': 'Bài học',
  'topic.tab.mindmap': 'Sơ đồ tư duy',
  'topic.tab.flashcards': 'Thẻ ghi nhớ',
  'topic.tab.story': 'Câu chuyện',
  'topic.tab.teachback': 'Giải thích lại',
  'topic.toc.title': 'Trên trang này',
  'topic.toc.connections': 'Chủ đề liên quan',

  // Review
  'review.title': 'Ôn tập hàng ngày',
  'review.show_answer': 'Hiện đáp án',
  'review.dont_know': 'Tôi không biết',
  'review.difficulty_note': 'Độ khó này là có chủ đích',
  'review.complete': 'Hoàn thành!',
  'review.back_home': 'Về trang chủ',
  'review.cards_reviewed': 'Thẻ đã ôn',
  'review.accuracy': 'Độ chính xác',
  'review.time': 'Thời gian',
  'review.empty': 'Đã ôn xong! Không có thẻ nào cần ôn.',

  // Ratings
  'rating.again': 'Lại',
  'rating.hard': 'Khó',
  'rating.good': 'Tốt',
  'rating.easy': 'Dễ',

  // Settings
  'settings.title': 'Cài đặt',
  'settings.appearance': 'Giao diện',
  'settings.language': 'Ngôn ngữ',
  'settings.ai_api': 'AI & API',
  'settings.review_prefs': 'Ôn tập',
  'settings.theme': 'Chủ đề',
  'settings.theme.dark': 'Tối',
  'settings.theme.light': 'Sáng',
  'settings.theme.system': 'Hệ thống',
  'settings.providers.title': 'Nhà cung cấp AI (BYOK)',
  'settings.providers.note': 'Khóa được mã hóa và lưu phía server. Không gửi về client.',
  'settings.providers.connected': 'Đã kết nối',
  'settings.providers.not_configured': 'Chưa cấu hình',

  // Components
  'component.why_prompt.label': 'Câu hỏi suy luận',
  'component.why_prompt.reveal': 'Hiện đáp án',
  'component.teach_back.label': 'Kỹ thuật Feynman',
  'component.teach_back.submit': 'Gửi để đánh giá',
  'component.quiz.check': 'Kiểm tra',
  'component.flashcard.show': 'Hiện đáp án',
  'component.flashcard.empty': 'Không có thẻ ghi nhớ.',
  'component.code.run': 'Chạy',
  'component.code.copy': 'Sao chép',
};
