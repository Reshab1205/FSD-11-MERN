const mongoose = require('mongoose')

const url = 'mongodb+srv://fsd10:fsd10@cluster0.tmtxvxf.mongodb.net/FSD11?appName=Cluster0'

// export const  add = () => {

// }

const connectDb = async () => {
    try {
        await mongoose.connect(url)
        console.log('Db Connected')
    } catch(err) {
        console.log('Db Error')
    }

}

module.exports = connectDb