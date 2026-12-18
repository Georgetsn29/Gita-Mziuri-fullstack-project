const express = require('express')
const app = express()
const path = require('path')

const PORT = 5000

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.static('public'))



app.listen(PORT, () => console.log(`server start on ${PORT}`))