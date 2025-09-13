const vechiles = require('../routes/routes')
const model = require('../models/model')

const vechileList = async (req,res) => {
    const vechilesListing = await model.find({})
    res.status(200).json({ vechilesListing })
}

const vechileEntry = async (req,res) => {
    try {
        const vechileEntries = await model.create(req.body)
        res.status(201).json({ vechileEntries }) // Use 201 for a successful creation
    } catch (error) {
        res.status(400).json({ msg: error.message }) // Send a JSON error response
    }
}

const vechileExit = async (req,res) =>{
    const { id : vechileID } = req.params
    const Veichle = await model.findOneAndUpdate({ _id: vechileID }, req.body, {
        new : true,
        runValidators : true,
    })
    if(!Veichle) {
        return `No vechile Entry with such ID`
    }
    res.status(200).json({ Veichle })
}

module.exports = {
    vechileList,
    vechileEntry,
    vechileExit,
}