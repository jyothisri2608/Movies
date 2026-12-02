const { default: mongoose } = require("mongoose");

var MovieSchema = new mongoose.Schema

    ({
        movieName: String,
        movieLocation: String,
        movieReleasedate: String,
        moviePrice: Number,
        movieCast: String
    })

var movie = mongoose.model("movie ", MovieSchema);

module.exports = movie;