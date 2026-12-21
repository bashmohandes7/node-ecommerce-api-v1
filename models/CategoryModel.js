import mongoose from 'mongoose';
// create schema for categories
const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Category name is required'],
        unique: [true, 'Category name must be unique'],   
        maxlength: [50, 'Category name must be less than 50 characters'],
        minlength: [3, 'Category name must be at least 3 characters']
    },
    slug: {
        type: String,
        required: [true, 'Category slug is required'],
        unique: [true, 'Category slug must be unique']
    }
},{timestamps: true});
// create model for categories
const Category = mongoose.model('Category', categorySchema);
export default Category;