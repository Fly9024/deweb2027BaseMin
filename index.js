
const __dirname = import.meta.dirname;
//const path = require ('path');//подключаем модуль с путями для маршрутизации по папкам
import path from 'path';
//const pathcontrollers = require('./controllers/pugcontroller');//функции контроллеров для маршрутов
import * as pathcontrollers from '#controllers/pugcontroller';
//const apicontrollers = require('./controllers/apicontrollers');//функции контроллеров для API
import apicontrollers from '#controllers/apicontrollers';
//const checkRole = require("./repository/auth");//импорт middleware для авторзации
//import {checkRole} from './repository/auth.js';
import {checkRole} from '#repo/auth';

//const express = require('express');//подключаем зависимость с экспрессом
import express from 'express'


//const session = require('express-session');//подключаем функционал для работы с сессиями
import session from 'express-session';

const app = express();//создаем приложение express

app.use(express.json());//middleware для парсинга json в express (без нее не распарсится тело асинхронного post-запроса в формате json)
app.use(express.urlencoded({ extended: true }));// Позволяет Express читать данные из обычных HTML-форм (POST запросы)
app.use(session({                    // Настройка сессий
  secret: 'super-secret-key-12345',  // Ключ для шифрования куки (придумайте сложный)
  resave: false,                     // Не перезаписывать сессию, если она не менялась
  saveUninitialized: false,          // Не создавать сессию для гостей, пока они не вошли
  cookie: {                          // Файлы cookie будут создаваться автоматически
    secure: false,                   // Поставьте true, если используете HTTPS
    maxAge: 1000 * 60 * 60 * 24      // Срок жизни куки(в миллисекундах). В данном примере — 1 день 
  }
}));
app.use((req, res, next) => {// Middleware для передачи сессии в Pug
  res.locals.session = req.session;
  next();
});
app.use(express.static(path.join(__dirname, 'public')));//задаем путь к папке с контентом
//делаем имитацию файла с маской, как будто он лежит в папке js (иначе сервер его не отдаст из папки node_modules по соображениям безопасности)
app.use('/js/imask.js', express.static(path.join(__dirname, '/node_modules/imask/dist/imask.min.js')));
//пробросили пути к файлам со стилями и скриптами bootstrap (и поместили их у layout)
app.use('/styles/bootstrap.css', express.static(path.join(__dirname, '/node_modules/bootstrap/dist/css/bootstrap.min.css')));
app.use('/js/bootstrap.js', express.static(path.join(__dirname, '/node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')));

app.set("view engine","pug"); //выбрать для использования web-движок pug

app.get("/",pathcontrollers.mainrender);
app.get("/login",pathcontrollers.loginrender);//страница для входа (уже была до этого)
app.post('/login',  pathcontrollers.loginPost);// Обработка отправки формы входа (POST-запрос)
app.get('/logout', pathcontrollers.logout);// Выход из аккаунта
app.get('/userpage',checkRole("Пользователь"),pathcontrollers.userPage);//страница пользователя
app.get('/adminpage',checkRole("Администратор"),pathcontrollers.adminPage);//страница администратора
app.get('/registration',pathcontrollers.regPage);//страница регистрации
app.post('/registration',pathcontrollers.regPost);//форма со страницы регистрации
app.get('/addorder',checkRole("Пользователь"),pathcontrollers.addOrderPage);
app.post('/addorder',checkRole("Пользователь"),pathcontrollers.addOrderPost);

const apiRouter = express.Router();//создание объекта Router
apiRouter.get('/check-login',apicontrollers.checkLogin);//задание роутеру его дочернего пути (без /api)
apiRouter.post('/change-status',apicontrollers.changeStatus);
apiRouter.post('/change-review',apicontrollers.changeReview);
app.use('/api',apiRouter);//сопоставление роутера с родительским путем /api

app.listen(3000);//сервер прослушивает запросы с localhost на 3000 порту