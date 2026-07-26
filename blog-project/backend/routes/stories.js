const express = require('express');
const router = express.Router();
const Story = require('../model/story');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Get all stories (logged-in users only)
router.get('/', authMiddleware, async (req, res) => {
  const stories = await Story.find();
  res.json(stories);
});

// Post a new story (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  const { title, author, content, category, imageUrl } = req.body;
  const newStory = new Story({ title, author, content, category, imageUrl });
  await newStory.save();
  res.status(201).json(newStory);
});

// GET a single story by ID (logged-in users only)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Story not found' });
    res.json(story);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a story (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const deletedStory = await Story.findByIdAndDelete(req.params.id);
    if (!deletedStory) return res.status(404).json({ message: 'Story not found' });
    res.status(200).json({ message: 'Story deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a comment to a story (logged-in users only)
router.post('/:id/comments', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Story not found' });

    story.comments.push({ text: req.body.text });
    await story.save();
    res.json(story);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Like a story (logged-in users only)
router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!story) return res.status(404).json({ message: 'Story not found' });
    res.json({ likes: story.likes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Unlike a story (logged-in users only)
router.post('/:id/unlike', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Story not found' });
    story.likes = Math.max(0, (story.likes || 0) - 1);
    await story.save();
    res.json({ likes: story.likes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Share a story (logged-in users only)
router.post('/:id/share', authMiddleware, async (req, res) => {
  try {
    const story = await Story.findByIdAndUpdate(
      req.params.id,
      { $inc: { shares: 1 } },
      { new: true }
    );
    if (!story) return res.status(404).json({ message: 'Story not found' });
    res.json({ shares: story.shares });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
