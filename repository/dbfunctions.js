import {Sequelize} from 'sequelize';
import initModels from '../models/init-models.js';
import { Op }  from 'sequelize'; //для более сложных операций на фильтрацию данных

//const { Sequelize } = require('sequelize'); //подключаем ORM
//const initModels = require('../models/init-models'); // Путь к сгенерированной папке с контекстом модели БД
const sequelize = new Sequelize(
    {
        dialect:'sqlite',
        storage:"./base_min.db",
		logging: false
    }
);
const models = initModels(sequelize);//инициализируем модель, чтобы программно к ней обращаться

export const logIn = async (login,password) =>!! await (models.users.findOne({where:{login:login,password:password}}));   //возвращает истину, если пользователь есть в БД

export const addUser = async (newuser) => {//добавление пользователя. данные передаются с формы в теле запроса
  try{
    await  models.users.create({//методы sequilize - асинхронные
      login:newuser.login, //перечисляем сначала поля родительской сущности
      password:newuser.password,
      FIO:newuser.fio,
      phone:newuser.phone,
      email:newuser.email     
    });
       console.log('Пользователь успешно добавлен');
  }
  catch (error) {
    console.error('Ошибка при добавлении:', error);
  }
}
//функция для проверки уникальности логина
export const checkLogin = async (login)=>!!await models.users.findOne({ where: { login:login }, attributes: ['login']});


//добавление заявки в базу
export const addOrder = async (order) => {
  try {
    await models.orders.create({
      start_date:order.date,
      room:order.room,
      pay_type:order.payType,
      user:order.user,
      status:'новая',
      user:order.user      
    });
  }
  catch (error) {
    console.error('Ошибка при добавлении:', error);
  }
};

//список заявок пользователя или администратора с учетом фильтров
export const orderList = async (filters) => {  
  
  const whereCondition={};
  let orders=[['start_date','ASC']];; //по умолчанию сортируем по возрастанию
  if (filters.nameFilter){
      whereCondition.user ={[Op.like]: `%${filters.nameFilter}%` }; //поиск по частичному совпадению
  }
  if (filters.roomFilter){
    whereCondition.room = filters.roomFilter;
  }
 if (filters.dateOrder){
  orders = [['start_date',filters.dateOrder]];
 } 
    //Делаем один универсальный запрос
 return await models.orders.findAll(
   {
   where: whereCondition,
   order: orders}
);
};

//обновление статуса заявки в модели
export const updateOrderStatus = async(idOrder,Status) => 
  {
    const updatedFields={};
    updatedFields.status = Status;
    if (Status !='завершена'){
      updatedFields.review = null;
    }
    await models.orders.update(updatedFields,{where:{id_order:idOrder}});
  }

//обновление отзыва на заявку
export const updateOrderReview = async (idOrder,review) => await models.orders.update({review:review},{where:{id_order:idOrder}});