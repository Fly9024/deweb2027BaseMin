const db = require('../repository/dbfunctions'); //подключаем еще раз, т.к. это другой файл
exports.checkLogin = async (req, res) => res.json(await db.checkLogin(req.query.login));

exports.changeStatus = async (req, res) =>{
    const {idOrder,Status} = req.body;
    await db.updateOrderStatus(idOrder,Status);
}
exports.changeReview = async (req, res) =>{
    const {idOrder,review} = req.body;
    await db.updateOrderReview(idOrder,review);
}
