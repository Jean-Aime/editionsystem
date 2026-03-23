import { Request, Response } from 'express';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const getAllArticles = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, isPublished } = req.query;

    const where: any = {};
    if (category) where.category = String(category);
    if (isPublished !== undefined) where.isPublished = isPublished === 'true';

    const articles = await prisma.article.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      status: 'success',
      results: articles.length,
      data: { articles },
    });
  } catch (error) {
    throw new AppError('Failed to fetch articles', 500);
  }
};

export const getArticleBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const article = await prisma.article.findUnique({
      where: { slug: String(slug) },
    });

    if (!article) {
      throw new AppError('Article not found', 404);
    }

    res.json({
      status: 'success',
      data: { article },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to fetch article', 500);
  }
};

export const createArticle = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug, title, excerpt, content, image, category, author, readTime, isPublished } = req.body;

    if (!slug || !title || !content) {
      throw new AppError('Missing required fields', 400);
    }

    const existingArticle = await prisma.article.findUnique({ where: { slug } });
    if (existingArticle) {
      throw new AppError('Article slug already exists', 400);
    }

    const article = await prisma.article.create({
      data: {
        slug,
        title,
        excerpt,
        content,
        image,
        category: category || 'TRAVEL',
        author: author || 'Mpho Editions',
        readTime: readTime || '5 min read',
        isPublished: isPublished || false,
      },
    });

    res.status(201).json({
      status: 'success',
      data: { article },
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to create article', 500);
  }
};

export const updateArticle = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, excerpt, content, image, category, author, readTime, isPublished } = req.body;

    const updateData: any = {};
    if (title) updateData.title = title;
    if (excerpt !== undefined) updateData.excerpt = excerpt;
    if (content) updateData.content = content;
    if (image) updateData.image = image;
    if (category) updateData.category = category;
    if (author) updateData.author = author;
    if (readTime) updateData.readTime = readTime;
    if (isPublished !== undefined) updateData.isPublished = isPublished;

    const article = await prisma.article.update({
      where: { id: String(id) },
      data: updateData,
    });

    res.json({
      status: 'success',
      data: { article },
    });
  } catch (error) {
    throw new AppError('Failed to update article', 500);
  }
};

export const deleteArticle = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.article.delete({
      where: { id: String(id) },
    });

    res.status(204).send();
  } catch (error) {
    throw new AppError('Failed to delete article', 500);
  }
};
