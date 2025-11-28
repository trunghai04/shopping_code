var express = require('express');
const Dashboard = require('../../Controller/admin/dashboard.controller');

var router = express.Router();

router.get('/stats', Dashboard.getStats);

module.exports = router;

