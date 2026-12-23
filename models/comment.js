const {Model,DataTypes} = require('sequelize')
const sequelize = require('../config/database.js')

class Comment extends Model{}

Comment.init(
    {
        id: {
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        content: {
            type:DataTypes.TEXT,
        },
        postId : {
            type:DataTypes.INTEGER
        },
       userId: {
        type:DataTypes.INTEGER
       } ,
       createdAt: {
        type:DataTypes.DATE
       },
       updatedAt:{
        type:DataTypes.DATE
       }
    },
    {
        sequelize,
        modelName:"Comment"
    }
)
module.exports = Comment