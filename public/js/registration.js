
IMask(document.getElementById('phone'), { mask: '8(000)000-00-00' });//применяем маску к телефону

const login = document.getElementById('login');//получаем логин с формы
const message = document.getElementById('message');//получаем надпись с формы

login.addEventListener('blur', async () =>{//асинхронная функция проверки уникальности логина 
  // alert(login.value);
 //   console.log(login);
    //запрос на проверку уникальности логина. Возвращает true/false в виде текста
    const responce = await fetch("/api/check-login?login=" + login.value);
   //в зависимости от существования логина в базе выводим уведомление и ставим валидаторы  
   if (await responce.json()) {
  //  if (login.value === 'Admin') {
        message.innerText = '❌ Этот логин уже занят';
        message.style.color = 'red';
        login.setCustomValidity('Логин должен быть уникальным');
    }
    else {
        message.innerText = '✅ Логин свободен';
        message.style.color = 'green';
        login.setCustomValidity('');
    }
});
