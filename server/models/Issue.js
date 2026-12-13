import mongoose from 'mongoose';

export const ISSUE_CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Internet',
  'Furniture',
  'Cleaning',
  'Other',
];

export const ISSUE_PRIORITIES = ['Low', 'Medium', 'High'];

export const ISSUE_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Issue title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters long'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Issue description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters long'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ISSUE_CATEGORIES,
        message: `Category must be one of: ${ISSUE_CATEGORIES.join(', ')}`,
      },
    },
    priority: {
      type: String,
      required: [true, 'Priority is required'],
      enum: {
        values: ISSUE_PRIORITIES,
        message: `Priority must be one of: ${ISSUE_PRIORITIES.join(', ')}`,
      },
      default: 'Medium',
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: {
        values: ISSUE_STATUSES,
        message: `Status must be one of: ${ISSUE_STATUSES.join(', ')}`,
      },
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

issueSchema.index({ status: 1, priority: 1, category: 1, createdAt: -1 });
issueSchema.index({ title: 1 });

const Issue = mongoose.models.Issue || mongoose.model('Issue', issueSchema);

export default Issue;