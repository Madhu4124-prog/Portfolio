require('dotenv').config()
const express    = require('express')
const cors       = require('cors')
const path       = require('path')
const connectDB  = require('./config/db')
const corsOptions  = require('./config/cors')
const errorHandler = require('./middleware/errorHandler')

const projectRoutes = require('./routes/projectRoutes')
const authRoutes    = require('./routes/authRoutes')
const contactRoutes = require('./routes/contactRoutes')
const uploadRoutes  = require('./routes/uploadRoutes')

const app  = express()
const PORT = process.env.PORT || 5000

connectDB()

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/projects', projectRoutes)
app.use('/api/auth',     authRoutes)
app.use('/api/contact',  contactRoutes)
app.use('/api/upload',   uploadRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }))

app.use(errorHandler)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
