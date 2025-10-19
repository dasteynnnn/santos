const API = 'BUDGET-CREDIT-CARD-1.0.0'
const uuid = require('uuidv4')
const service = require('./budgetService')

exports.creditCardCalculate = async (req, res) => {
    const ACTION = 'CALCULATE-CREDIT-CARD'
    const TRAN_ID = uuid.uuid()

    logger.info(API, ACTION, TRAN_ID, `REQUEST`, req.body)

    const body = req.body

    if(!body || !body.length) {
        const details = 'Invalid Request Body'
        logger.error(API, ACTION, TRAN_ID, `RESPONSE`, details)
        return res.status(500).send({
            status: 'Failed',
            details
        })
    }

    let result = []

    body.forEach(data => {
        let calculate = service.calculate(data)
        let duration = calculate.length

        result.push({
            name : data.name,
            payment : service.pesofy(data.payment),
            duration : duration + " months",
            remainingBalance : calculate[duration - 1].balanceAfterPayment,
            breakDown : calculate
        })
    });

    const response = {
        'status': 'Success',
        'details' : result
    }

    logger.info(API, ACTION, TRAN_ID, `RESPONSE`, response)

    res.send(response)
}