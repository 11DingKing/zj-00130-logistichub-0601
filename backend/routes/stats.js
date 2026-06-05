const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { authenticateToken, requireRole } = require('../middleware/auth');

router.get('/overview', authenticateToken, statsController.getOverviewStats);
router.get('/warehouse-utilization', authenticateToken, statsController.getWarehouseUtilization);
router.get('/turnover', authenticateToken, statsController.getInventoryTurnover);
router.get('/timeliness', authenticateToken, statsController.getTimelinessStats);
router.get('/slow-moving-ratio', authenticateToken, statsController.getSlowMovingRatio);
router.get('/transactions', authenticateToken, statsController.getTransactionStats);
router.get('/merchant/overview', authenticateToken, requireRole('merchant'), statsController.getMerchantOverview);

module.exports = router;
