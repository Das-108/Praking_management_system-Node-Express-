const mongoose = require('mongoose')

const vechileSchema = new mongoose.Schema ({
    ownerName : {
        type: String,
        require: [true, 'must pass the name'],
        maxlength: [20, 'Name cannot be more than 20 charaters']
    },
    vechileNumber : {
        type : String,
        require : [true, 'Veichle Number must be recorded'],
        maxlength: [10, 'Veichle Number cannot exceed more than 20 charaters'],
    },
    contact : {
        type : String,
        require: [true, 'Please provide Phone Number'],
        maxlength: [10, 'Nepalese phone Number cannot exceed more than 10 letters'],
    },
    entryTime : {
        type : Date,
        default : Date.now,
    },
},{   
    timestamps : {createdAt: false, updatedAt : true},
})

module.exports = mongoose.model('model',vechileSchema)