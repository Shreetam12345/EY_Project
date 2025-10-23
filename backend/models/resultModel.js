const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Result = sequelize.define("Result", {
  userId: { type: DataTypes.INTEGER, allowNull: false },
  validationScore: { type: DataTypes.FLOAT },
  reportUrl: { type: DataTypes.STRING },
  createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

module.exports = Result;
