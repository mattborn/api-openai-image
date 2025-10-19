const functions = require('@google-cloud/functions-framework')
const { OpenAI, toFile } = require('openai')
const { formidable } = require('formidable')

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

functions.http('openai-image', async (req, res) => {
  //cloud.google.com/functions/docs/samples/functions-http-cors#functions_http_cors-nodejs
  res.set('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.set('Access-Control-Max-Age', '3600')
    res.status(204).send('')
  } else {
    try {
      if (req.headers['content-type'].startsWith('application/json')) {
        const result = await openai.images.generate(req.body)
        res.status(200).json(result.data)
      } else {
        const form = formidable({ multiples: true })

        form.parse(req, async (_, fields, files) => {
          const images = await Promise.all(
            files.image.map((file) =>
              toFile(file.filepath, file.originalFilename, {
                type: file.mimetype,
              }),
            ),
          )

          const result = await openai.images.edit({
            ...fields,
            image: images,
          })

          res.status(200).json(result.data)
        })
      }
    } catch (error) {
      res.status(500).set('Content-Type', 'text/plain').send(String(error))
    }
  }
})
