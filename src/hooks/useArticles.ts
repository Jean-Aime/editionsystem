import { useState, useEffect } from 'react';
import { articleService } from '../services/api';

interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
  image: string;
  readTime: string;
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface UseArticlesReturn {
  articles: Article[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useArticles = (publishedOnly: boolean = true): UseArticlesReturn => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const response: any = await articleService.getAll();
      
      if (response.data && response.data.articles) {
        let articleList = response.data.articles;
        
        if (publishedOnly) {
          articleList = articleList.filter((article: Article) => article.isPublished);
        }
        
        setArticles(articleList);
      } else {
        setArticles([]);
      }
    } catch (err: any) {
      console.error('Error fetching articles:', err);
      setError(err.message || 'Failed to load articles');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, [publishedOnly]);

  return { articles, loading, error, refetch: fetchArticles };
};

interface UseArticleBySlugReturn {
  article: Article | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useArticleBySlug = (slug: string): UseArticleBySlugReturn => {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticle = async () => {
    if (!slug) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response: any = await articleService.getBySlug(slug);
      
      if (response.data && response.data.article) {
        setArticle(response.data.article);
      } else {
        setArticle(null);
      }
    } catch (err: any) {
      console.error('Error fetching article:', err);
      setError(err.message || 'Failed to load article');
      setArticle(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  return { article, loading, error, refetch: fetchArticle };
};

export type { Article };
