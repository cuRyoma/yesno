var express = require('express');
var router = express.Router();
const request = require('request');

/* GET /yesno : YesNo API (https://yesno.wtf/api) の結果をJSONで返す */
router.get('/', async (req, res) => {
  request('https://yesno.wtf/api', function (error, response, body) {
    if (!error && response.statusCode == 200) {
      const data = JSON.parse(body);
      res.json(data);
    } else {
      res.status(502).json({ error: 'YesNo API request failed' });
    }
  });
});

module.exports = router;
