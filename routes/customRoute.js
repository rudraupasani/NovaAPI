const express = require('express');
const router = express.Router();
const customApiController = require('../controllers/customApiController');

router.post('/create', customApiController.createCustomApi);
router.get('/:slug', customApiController.getCustomApi);

module.exports = router;
