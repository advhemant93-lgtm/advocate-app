const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const ctrl = require('../controllers/feesController');

router.get('/', authMiddleware, ctrl.list);
router.post('/', authMiddleware, ctrl.create);
router.get('/:id/receipt', authMiddleware, ctrl.receipt);
router.get('/export/csv', authMiddleware, requireRole('partner'), ctrl.exportCsv);

module.exports = router;
