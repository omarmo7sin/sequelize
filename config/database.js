const {Sequelize} = require('sequelize');

const sequelize = new Sequelize({
    database:'sequelize_task',
    host:'localhost',
    password:'',
    username:'root',
    dialect:'mysql'
})


sequelize.authenticate()
.then(()=>{console.log('DB Connected')})
.catch((err)=>{console.log("DB Connection Error",err)})

module.exports = sequelize;
