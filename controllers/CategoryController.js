
import Category from './../models/CategoryModel.js';
import slugify from 'slugify';
import asyncHandler from 'express-async-handler';
// @desc Get all categories
// @route GET /api/v1/categories
// @access Public
const index = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const categories = await Category.find({}).skip(skip).limit(limit);
    res.status(200).json({ count: categories.length, page,data: categories });
});
// @desc Create a new category
// @route POST /api/v1/categories
// @access Private
const create = asyncHandler(async (req, res) => {
    const { name } = req.body; // destructure name from request body
    const category = await Category.create({ name, slug: slugify(name) });
    res.status(201).json({ data: category });
});
// @desc Get a single category by ID
// @route GET /api/v1/categories/:id
// @access Public
const show = asyncHandler(async (req, res) => {
    const category = await Category.findById(String(req.params.id));
    res.status(200).json({ data: category });
});
// @desc Update a category by ID
// @route PUT /api/v1/categories/:id
// @access Private
const update = asyncHandler(async (req, res) => {
    const { name } = req.body; // destructure name from request body
    const category = await Category.findByIdAndUpdate(String(req.params.id), { name, slug: slugify(name) }, { new: true });
    res.status(200).json({ data: category });
});
// @desc Delete a category by ID
// @route DELETE /api/v1/categories/:id
// @access Private
const destroy = asyncHandler(async (req, res) => {
    await Category.findByIdAndDelete(String(req.params.id));
    res.status(204).json({ message: 'Category deleted successfully' });
});
export { index, create, show, update, destroy };