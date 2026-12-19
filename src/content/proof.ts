// Доказательства для главной: опубликованные статьи и отзывы авторов.
// Блок на главной появляется сам, когда здесь есть хотя бы одна запись.
// Только настоящие данные от заказчика: отзывы — с согласия автора.

export type PublishedArticle = {
  title: string; // название статьи как в журнале
  journal: string; // название журнала
  index: 'Scopus' | 'OAK' | 'Web of Science' | 'Other';
  year: number;
  url: string; // ссылка на статью в журнале (DOI или страница статьи)
};

export type Review = {
  name: string; // имя автора, как он разрешил подписать
  role: { uz: string; ru: string; en: string }; // например «PhD, SamDU»
  text: { uz: string; ru: string; en: string };
  articleUrl?: string; // ссылка на его опубликованную статью, если есть
};

export const publishedArticles: PublishedArticle[] = [];

export const reviews: Review[] = [];
