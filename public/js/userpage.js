const container = document.getElementById('orders-container');
const btnTable = document.getElementById('btn-table');
const btnList = document.getElementById('btn-list');
function switchView(viewType) {   
    if (viewType === 'table') {
        container.classList.remove('view-list');
        container.classList.add('view-table');
        btnTable.classList.add('active');
        btnList.classList.remove('active');
    } else {
        container.classList.remove('view-table');
        container.classList.add('view-list');
        btnTable.classList.remove('active');
        btnList.classList.add('active');
    }
}
btnTable.addEventListener('click', () => switchView('table'));
btnList.addEventListener('click', () => switchView('list'));
document.addEventListener('DOMContentLoaded',()=> switchView('list'))

document.addEventListener('click', async (event)=>{   
    if (event.target.classList.contains('btn-review')) {             
        const selectElement = event.target;  
        const idOrder = selectElement.dataset.id;    
        const review = prompt("Введите отзыв на заявку:"); 
        if (review || review.trim() !== '')
        {
            fetch('api/change-review',{
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({ idOrder: idOrder, review: review })
              });
        }       
    }
});

