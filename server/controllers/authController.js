const User          = require('../models/User')
const bcrypt        = require('bcryptjs')
const generateToken = require('../utils/generateToken')

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })

    const isMatch = await bcrypt.compare(password, user.passwordHash)
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })

    const token = generateToken(user._id)
    res.json({ token, user: { id: user._id, email: user.email } })
  } catch (err) { next(err) }
}
