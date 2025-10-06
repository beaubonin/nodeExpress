const express = require('express');
const app = express()

app.get('/', (req, res) => {
    console.log('user hit the server')
    res.status(200).send('Home Page')
})

app.listen(5001, () => {
    console.log('Server is listening on port 5001....')
})

// app.get
// app.post
// app.put
// app.delete
// app.all
// app.use
// app.listen

