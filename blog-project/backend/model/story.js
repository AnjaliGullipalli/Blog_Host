const mongoose = require('mongoose');

const StorySchema = new mongoose.Schema({
  title: String,
  author: String,
  content: String,
  category: String,
  likes: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  imageUrl:String,

  date: {
    type: Date,
    default: Date.now,
  },
  comments: [
    {
      text: String,
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

module.exports = mongoose.model('Story', StorySchema);
