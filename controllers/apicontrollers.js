//const db = require('../repository/dbfunctions'); //подключаем еще раз, т.к. это другой файл
import * as db from '#repo/dbfunctions';
const checkLogin = async (req, res) => res.json(await db.checkLogin(req.query.login));

const changeStatus = async (req, res) =>{
    const {idOrder,Status} = req.body;
    await db.updateOrderStatus(idOrder,Status);
}
const changeReview = async (req, res) =>{
    const {idOrder,review} = req.body;
    await db.updateOrderReview(idOrder,review);
}

export default {
  checkLogin,
  changeStatus,
  changeReview
};