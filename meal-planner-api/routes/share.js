const express = require('express');
const ShareController = require('../controllers/ShareController');

const router = express.Router();

router.post('/', ShareController.shareMealPlan);
router.get('/:shareLink', ShareController.getSharedMealPlan);

module.exports = router;