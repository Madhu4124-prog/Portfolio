require('dotenv').config({ path: '../server/.env' })
const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')

const connectAndSeed = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Connected to MongoDB')

  const Project = require('../server/models/Project')
  const User    = require('../server/models/User')

  await Project.deleteMany()
  await User.deleteMany()

  await Project.insertMany([
    {
      title: 'Personal Portfolio',
      description: 'A full-stack portfolio website built with React and Node.js to showcase projects and skills.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
      liveURL:   'https://yourportfolio.com',
      githubURL: 'https://github.com/yourusername/portfolio',
      featured:  true,
    },
    {
      title: 'Task Manager App',
      description: 'A productivity app with real-time updates, drag-and-drop tasks, and user authentication.',
      techStack: ['React', 'Express', 'PostgreSQL', 'JWT'],
      githubURL: 'https://github.com/yourusername/task-manager',
    },
    {
      title: 'Weather Dashboard',
      description: 'A weather app showing current conditions and 7-day forecasts using OpenWeatherMap API.',
      techStack: ['React', 'Axios', 'CSS Modules'],
      liveURL:   'https://weather.yourportfolio.com',
      githubURL: 'https://github.com/yourusername/weather-app',
    },
  ])

  // IMPORTANT: Change email and password before running
  const passwordHash = await bcrypt.hash('admin123', 12)
  await User.create({ email: 'admin@portfolio.com', passwordHash })

  console.log('Database seeded successfully!')
  console.log('Admin credentials: admin@portfolio.com / admin123')
  console.log('IMPORTANT: Change these credentials before deploying!')
  mongoose.connection.close()
}

connectAndSeed().catch(err => {
  console.error('Seeding failed:', err)
  process.exit(1)
})
