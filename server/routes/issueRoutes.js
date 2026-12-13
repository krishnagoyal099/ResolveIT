import express from 'express';
import {
  getIssueStats,
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue,
} from '../controllers/issueController.js';

const router = express.Router();

router.get('/stats', getIssueStats);
router.route('/').get(getIssues).post(createIssue);
router.route('/:id').get(getIssueById).put(updateIssue).delete(deleteIssue);

export default router;