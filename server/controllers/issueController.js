import mongoose from 'mongoose';
import Issue, {
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from '../models/Issue.js';
import ApiError from '../utils/ApiError.js';

const escapeRegex = (text) => text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');

const validateIssuePayload = (payload, isPartial = false) => {
  const errors = [];
  const { title, description, category, priority, status } = payload;

  if (!isPartial || title !== undefined) {
    if (!title || typeof title !== 'string' || !title.trim()) {
      errors.push('Title is required');
    } else if (title.trim().length < 5 || title.trim().length > 120) {
      errors.push('Title must be between 5 and 120 characters');
    }
  }

  if (!isPartial || description !== undefined) {
    if (!description || typeof description !== 'string' || !description.trim()) {
      errors.push('Description is required');
    } else if (description.trim().length < 10 || description.trim().length > 2000) {
      errors.push('Description must be between 10 and 2000 characters');
    }
  }

  if (!isPartial || category !== undefined) {
    if (!category || !ISSUE_CATEGORIES.includes(category)) {
      errors.push(`Category must be one of: ${ISSUE_CATEGORIES.join(', ')}`);
    }
  }

  if (!isPartial || priority !== undefined) {
    if (!priority || !ISSUE_PRIORITIES.includes(priority)) {
      errors.push(`Priority must be one of: ${ISSUE_PRIORITIES.join(', ')}`);
    }
  }

  if (status !== undefined && !ISSUE_STATUSES.includes(status)) {
    errors.push(`Status must be one of: ${ISSUE_STATUSES.join(', ')}`);
  }

  return errors;
};

/**
 * @desc    Get aggregated dashboard statistics
 * @route   GET /api/issues/stats
 * @access  Public
 */
export const getIssueStats = async (req, res, next) => {
  try {
    const [facets] = await Issue.aggregate([
      {
        $facet: {
          totalCount: [{ $count: 'count' }],
          byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
          byPriority: [{ $group: { _id: '$priority', count: { $sum: 1 } } }],
          byCategory: [{ $group: { _id: '$category', count: { $sum: 1 } } }],
          recentIssues: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
          ],
        },
      },
    ]);

    const total = facets?.totalCount?.[0]?.count || 0;

    const statusCounts = {
      Pending: 0,
      'In Progress': 0,
      Resolved: 0,
    };
    (facets?.byStatus || []).forEach((item) => {
      if (statusCounts[item._id] !== undefined) {
        statusCounts[item._id] = item.count;
      }
    });

    const priorityCounts = {
      Low: 0,
      Medium: 0,
      High: 0,
    };
    (facets?.byPriority || []).forEach((item) => {
      if (priorityCounts[item._id] !== undefined) {
        priorityCounts[item._id] = item.count;
      }
    });

    const categoryCounts = ISSUE_CATEGORIES.reduce((acc, cat) => {
      acc[cat] = 0;
      return acc;
    }, {});
    (facets?.byCategory || []).forEach((item) => {
      if (categoryCounts[item._id] !== undefined) {
        categoryCounts[item._id] = item.count;
      }
    });

    const resolutionRate =
      total > 0 ? Number(((statusCounts.Resolved / total) * 100).toFixed(1)) : 0;

    return res.status(200).json({
      success: true,
      message: 'Dashboard statistics retrieved successfully',
      data: {
        total,
        statusCounts,
        priorityCounts,
        categoryCounts,
        resolutionRate,
        recentIssues: facets?.recentIssues || [],
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all issues with search, filter, sort, and pagination
 * @route   GET /api/issues
 * @access  Public
 */
export const getIssues = async (req, res, next) => {
  try {
    const {
      search = '',
      status = '',
      priority = '',
      category = '',
      sort = 'newest',
      page = 1,
      limit = 10,
    } = req.query;

    const query = {};

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());
      query.title = { $regex: safeSearch, $options: 'i' };
    }

    if (status && status !== 'All') {
      if (!ISSUE_STATUSES.includes(status)) {
        return next(new ApiError(400, `Invalid status filter: ${status}`));
      }
      query.status = status;
    }

    if (priority && priority !== 'All') {
      if (!ISSUE_PRIORITIES.includes(priority)) {
        return next(new ApiError(400, `Invalid priority filter: ${priority}`));
      }
      query.priority = priority;
    }

    if (category && category !== 'All') {
      if (!ISSUE_CATEGORIES.includes(category)) {
        return next(new ApiError(400, `Invalid category filter: ${category}`));
      }
      query.category = category;
    }

    const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [issues, total] = await Promise.all([
      Issue.find(query).sort(sortOption).skip(skip).limit(limitNum).lean(),
      Issue.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Issues retrieved successfully',
      data: issues,
      meta: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single issue by ID
 * @route   GET /api/issues/:id
 * @access  Public
 */
export const getIssueById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, `Invalid issue ID format: ${id}`));
    }

    const issue = await Issue.findById(id).lean();

    if (!issue) {
      return next(new ApiError(404, `Issue not found with ID: ${id}`));
    }

    return res.status(200).json({
      success: true,
      message: 'Issue retrieved successfully',
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new maintenance issue
 * @route   POST /api/issues
 * @access  Public
 */
export const createIssue = async (req, res, next) => {
  try {
    const validationErrors = validateIssuePayload(req.body, false);
    if (validationErrors.length > 0) {
      return next(new ApiError(400, validationErrors[0], validationErrors));
    }

    const { title, description, category, priority, status } = req.body;

    const newIssue = await Issue.create({
      title: title.trim(),
      description: description.trim(),
      category,
      priority: priority || 'Medium',
      status: status || 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Issue created successfully',
      data: newIssue,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing issue
 * @route   PUT /api/issues/:id
 * @access  Public
 */
export const updateIssue = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, `Invalid issue ID format: ${id}`));
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return next(new ApiError(400, 'Update payload cannot be empty'));
    }

    const validationErrors = validateIssuePayload(req.body, true);
    if (validationErrors.length > 0) {
      return next(new ApiError(400, validationErrors[0], validationErrors));
    }

    const updateFields = {};
    if (req.body.title !== undefined) updateFields.title = req.body.title.trim();
    if (req.body.description !== undefined)
      updateFields.description = req.body.description.trim();
    if (req.body.category !== undefined) updateFields.category = req.body.category;
    if (req.body.priority !== undefined) updateFields.priority = req.body.priority;
    if (req.body.status !== undefined) updateFields.status = req.body.status;

    const updatedIssue = await Issue.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true,
    });

    if (!updatedIssue) {
      return next(new ApiError(404, `Issue not found with ID: ${id}`));
    }

    return res.status(200).json({
      success: true,
      message: 'Issue updated successfully',
      data: updatedIssue,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an issue
 * @route   DELETE /api/issues/:id
 * @access  Public
 */
export const deleteIssue = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new ApiError(400, `Invalid issue ID format: ${id}`));
    }

    const deletedIssue = await Issue.findByIdAndDelete(id);

    if (!deletedIssue) {
      return next(new ApiError(404, `Issue not found with ID: ${id}`));
    }

    return res.status(200).json({
      success: true,
      message: 'Issue deleted successfully',
      data: { id: deletedIssue._id },
    });
  } catch (error) {
    next(error);
  }
};