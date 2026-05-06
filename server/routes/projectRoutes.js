const express = require('express')
const router  = express.Router()
const { getAllProjects, getProjectById, createProject, updateProject, deleteProject } =
  require('../controllers/projectController')
const authMiddleware     = require('../middleware/authMiddleware')
const { validateProject } = require('../middleware/validate')

router.get('/',    getAllProjects)
router.get('/:id', getProjectById)
router.post('/',   authMiddleware, validateProject, createProject)
router.put('/:id', authMiddleware, validateProject, updateProject)
router.delete('/:id', authMiddleware, deleteProject)

module.exports = router
