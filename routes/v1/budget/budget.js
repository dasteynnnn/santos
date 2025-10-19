const express = require('express')
const router = express.Router()

const budgetController = require('./budgetController')

router.post('/credit/card/calculate', budgetController.creditCardCalculate)

module.exports = router