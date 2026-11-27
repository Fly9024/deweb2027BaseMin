var DataTypes = require("sequelize").DataTypes;
var _orders = require("./orders");
var _users = require("./users");

function initModels(sequelize) {
  var orders = _orders(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);

  orders.belongsTo(users, { as: "user_user", foreignKey: "user"});
  users.hasMany(orders, { as: "orders", foreignKey: "user"});

  return {
    orders,
    users,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
