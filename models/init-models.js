import _sequelize from "sequelize";
const DataTypes = _sequelize.DataTypes;
import _orders from  "./orders.js";
import _users from  "./users.js";

export default function initModels(sequelize) {
  const orders = _orders.init(sequelize, DataTypes);
  const users = _users.init(sequelize, DataTypes);

  orders.belongsTo(users, { as: "user_user", foreignKey: "user"});
  users.hasMany(orders, { as: "orders", foreignKey: "user"});

  return {
    orders,
    users,
  };
}
