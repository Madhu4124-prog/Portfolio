const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  techStack:   [{ type: String, trim: true }],
  liveURL:     { type: String, trim: true },
  githubURL:   { type: String, trim: true },
  imageURL:    { type: String, trim: true },
  featured:    { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Project', projectSchema)
