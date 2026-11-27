const db = require('../repository/dbfunctions');

exports.mainrender = (req, res) => res.render("main",{title:"главная страница"});//убрали добавление пользователя. 
exports.loginrender = (req, res) => res.render("login",{title:"страница входа в систему"});
exports.loginPost = async (req, res) => { //обработчик post-запроса со страницы авторизации
    const { login, password } = req.body; //получаем из тела запроса передаваемые логин и пароль
    if (login ==='Conf2027' && password=="Demo77")
    {
      req.session.user = { //записываем его метрики для авторизации в сессию
          login: 'Conf2027', //логин пользователя, как уникальный его идентификатор       
          role:"Администратор"
        }   
    }
    else
    {
      const logined = await db.logIn(login,password);// вынесли логику обращения к базе данных в отдельную функцию
      console.log(logined);
      if(logined){ //если пользователь существует
          req.session.user = { //записываем его метрики для авторизации в сессию
          login: login, //логин пользователя, как уникальный его идентификатор
          role:"Пользователь"
        }   
      }    
    }
    
    
    
    res.redirect('/');//в любом случае после этого переходим на главную страницу
  };
  exports.logout = (req, res) => {//выход из системы
    req.session.destroy(() => { // Удаляем сессию на сервере
      res.clearCookie('connect.sid'); // Очищаем куку в браузере (имя по умолчанию в express-session)
      res.redirect('/login'); //затем переадресовываем на страницу входа (но можно реализовать и другую логику)
    });
  };
  
  exports.userPage = async (req, res) => res.render("userpage",{title:"страница пользователя",orders: await db.orderList({nameFilter:req.session.user.login})});  
  exports.adminPage =async (req, res) => res.render("adminpage",{
    title:"страница администратора",
    filters: req.query,
    orders: await db.orderList(req.query)    
  });
  exports.regPage = (req, res) => res.render("registration");
  exports.regPost = async (req, res) => {   
    await db.addUser(req.body);//за добавление в базу отвечает соответствующая функция
    res.redirect('/login');//после регистрации переходим на страницу входа
  };

  exports.addOrderPage = async (req,res) => res.render("addorder");  
  exports.addOrderPost = async (req,res) =>{
      await db.addOrder(req.body); 
      res.redirect('/userpage');
  };
    