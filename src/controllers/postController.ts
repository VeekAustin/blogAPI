import { Response, NextFunction } from "express";
import Post from "../models/Post";
import { AuthRequest } from "../middleware/authMiddleware";

// @desc   Create a new post
// @route  POST /api/posts
// @access Private
export const createPost = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { title, content, published } = req.body;

    if (!title || !content) {
      res.status(400).json({ message: "Title and content are required" });
      return;
    }

    const post = await Post.create({
      title,
      content,
      published,
      author: req.user!._id, // set by the protect middleware
    });

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all posts
// @route  GET /api/posts
// @access Public
export const getPosts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const posts = await Post.find().populate("author", "name email");
    res.status(200).json({ count: posts.length, posts });
  } catch (error) {
    next(error);
  }
};

// @desc   Get a single post by ID
// @route  GET /api/posts/:id
// @access Public
export const getPostById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name email");

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    res.status(200).json({ post });
  } catch (error) {
    next(error);
  }
};

// @desc   Update a post
// @route  PUT /api/posts/:id
// @access Private (only the post's author)
export const updatePost = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    if (post.author.toString() !== req.user!._id.toString()) {
      res.status(403).json({ message: "You can only update your own posts" });
      return;
    }

    const { title, content, published } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (published !== undefined) post.published = published;

    await post.save();

    res.status(200).json({ message: "Post updated successfully", post });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete a post
// @route  DELETE /api/posts/:id
// @access Private (only the post's author)
export const deletePost = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    if (post.author.toString() !== req.user!._id.toString()) {
      res.status(403).json({ message: "You can only delete your own posts" });
      return;
    }

    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    next(error);
  }
};