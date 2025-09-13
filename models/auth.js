const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const userSchema = new mongoose.Schema ({
    username : {
        type : String,
        require : [true, 'Please Enter user Name'],
        unique : true
    },
    password :{
        type : String,
        require : [true, 'Please Enter password']
    }
})

// hashisng the password 
userSchema.pre('save',async function (next) {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,salt)
    next()
})

userSchema.methods.matchPassword = async function (enternedPassword) {
    return await bcrypt.compare(enternedPassword, this.password)
}

module.exports = mongoose.model('User',userSchema)