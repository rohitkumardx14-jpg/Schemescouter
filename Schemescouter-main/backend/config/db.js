const mongoose = require('mongoose')

async function connectDB() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error(
      'Missing MONGODB_URI. Set it in your environment, e.g. MONGODB_URI=mongodb://127.0.0.1:27017/schemescout'
    )
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10_000,
    })
    // eslint-disable-next-line no-console
    console.log(`MongoDB connected: ${mongoose.connection.name}`)
  } catch (err) {
    const isAtlas = typeof uri === 'string' && uri.startsWith('mongodb+srv://')
    if (isAtlas) {
      throw new Error(
        [
          'Failed to connect to MongoDB Atlas.',
          '',
          'Most common fix:',
          '- In Atlas: Security → Network Access → Add IP Address',
          '- Add your current IP (or use 0.0.0.0/0 for dev only)',
          '',
          'Also ensure your MONGODB_URI includes a database name, e.g.:',
          'mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority&appName=<app>',
          '',
          `Original error: ${err?.message || String(err)}`,
        ].join('\n')
      )
    }
    throw err
  }
}

module.exports = { connectDB }

