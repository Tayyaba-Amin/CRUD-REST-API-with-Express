import Post from "../models/Post.js";

// @desc    Get all posts
// @route   GET /api/posts
export const getPosts = async (req, res, next) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single post
// @route   GET /api/posts/:id
export const getPost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            const error = new Error("Post not found");
            error.statusCode = 404;
            return next(error);
        }
        res.status(200).json(post);
    } catch (error) {
        next(error);
    }
};

// @desc    Create new post
// @route   POST /api/posts
export const createPost = async (req, res, next) => {
    try {
        const { title, content } = req.body;
        const post = await Post.create({
            title,
            content,
        });
        res.status(201).json(post);
    } catch (error) {
        next(error);
    }
};

// @desc    Update post
// @route   PUT /api/posts/:id
export const updatePost = async (req, res, next) => {
    try {
        const { title, content } = req.body;
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { title, content },
            {
                new: true,
                runValidators: true,
            }
        );
        if (!post) {
            const error = new Error("Post not found");
            error.statusCode = 404;
            return next(error);
        }
        res.status(200).json(post);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
export const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) {
            const error = new Error("Post not found");
            error.statusCode = 404;
            return next(error);
        }
        res.status(200).json({
            message: "Post deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};