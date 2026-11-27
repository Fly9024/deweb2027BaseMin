document.addEventListener('change', (event)=>{
    //проверяем, что событие change вызвал именно один из наших селектов
    if (event.target.classList.contains('select-status')) {
        //получаем конкретный элемент, который вызвал событие
        const selectElement = event.target;        
        // Получаем ID заявки из data-атрибута
        const idOrder = selectElement.dataset.id;         
        // Получаем выбранный новый статус
        const newStatus = selectElement.value;        
        fetch('api/change-status',{
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ idOrder: idOrder, Status: newStatus })
          });
    }
});