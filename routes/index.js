var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  // 第5回 実習：Express 2 と表示する
  res.render('index', { title: 'Express 2' });
});

module.exports = router;
