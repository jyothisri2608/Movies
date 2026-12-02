var express = require('express');
const movie = require('../models/movie');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/hello', (req, res) => {
  res.send("Hello Jyothi")
})
router.get("/all", (req, res) => {
  movie.find({})
    .then((docs) => res.json(docs))
    .catch((err) => console.log(err))
})
router.post('/add', function (req, res) {
  var pl = req.body;
  movie.create(pl)
    .then(() => res.json({ "status": "movies added successfully" }))
    .catch((err) => console.log(err))
})
router.get("/movie", (req, res) => {
  var search = req.query.search;
  console.log(search);
  movie.find({
    $or: [
      {
        movieName: { $regex: search, $options: "i" }
      },
      {
        movieLocation: { $regex: search, $options: "i" }
      },
      {
        moviePrice: isNaN(search) ? null : Number(search)
      }
    ]
  })
    .then((data) => res.json(data))
    .catch((err) => console.log(err))
})

module.exports = router;
