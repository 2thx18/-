// Проверка открытия/закрытия салона
function checkStatus(){
  const now = new Date();
  const day = now.getDay(); // 0 = вс
  const hour = now.getHours();
  let status = '';

  if(day >= 1 && day <= 5){
    status = (hour >= 10 && hour < 20) ? 'Сейчас открыто' : 'Сейчас закрыто';
  } else {
    status = (hour >= 10 && hour < 18) ? 'Сейчас открыто' : 'Сейчас закрыто';
  }

  document.getElementById('status').textContent = status;
}

checkStatus();
setInterval(checkStatus, 60000);

// Обработка формы
document.getElementById('form').addEventListener('submit', function(e){
  e.preventDefault();

  const name = this.name.value.trim();
  const phone = this.phone.value.trim();
  const datetime = new Date(this.datetime.value);

  if(!name || !phone || !datetime){
    document.getElementById('form-message').textContent = 'Заполните все поля!';
    document.getElementById('form-message').style.color = 'red';
    return;
  }

  // Проверка рабочего времени
  const day = datetime.getDay();
  const hour = datetime.getHours();
  let valid = false;

  if(day >= 1 && day <= 5 && hour >= 10 && hour < 20) valid = true;
  if((day === 0 || day === 6) && hour >= 10 && hour < 18) valid = true;

  if(!valid){
    document.getElementById('form-message').textContent = 'Выбрано недопустимое время!';
    document.getElementById('form-message').style.color = 'red';
    return;
  }

  // Случайный номер барбера
  const barberNumber = Math.floor(Math.random() * 10) + 1;

  // Открываем новое окно с деталями
  const win = window.open('', '_blank', 'width=400,height=400');
  win.document.write(`
    <html>
      <head>
        <title>Барбер #${barberNumber}</title>
        <style>
          body { font-family: Arial; text-align: center; background: #f5f5f5; }
          header { background: #4b0082; color: #fff; padding: 10px; }
          section { margin: 20px; }
        </style>
      </head>
      <body>
        <header>Барбер #${barberNumber}</header>
        <section>
          <h2>Вы записаны!</h2>
          <p>Имя: ${name}</p>
          <p>Телефон: ${phone}</p>
          <p>Дата и время: ${datetime.toLocaleString()}</p>
        </section>
      </body>
    </html>
  `);

  document.getElementById('form-message').textContent = 'Окно с записью открыто!';
  document.getElementById('form-message').style.color = 'green';
  this.reset();
});