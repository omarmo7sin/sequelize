const sequelize = require("../config/database.js");
const { DataTypes } = require("sequelize");
const user = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  password: {
    validate: {
      checkPasswordLength(value) {
        if (value.length <= 6) {
          throw new Error("Password must be more than 6 chars");
        }
      },
    },
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("admin", "user"),
  },
  createdAt: {
    type: DataTypes.DATE,
  },
  updatedAt: {
    type: DataTypes.DATE,
  },
});
user.beforeCreate((user)=>{
        if(user.name.length<3){
            throw new Error("name mst be at least 3 chars")
        }
    }),

module.exports = user;
