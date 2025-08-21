const div = document.querySelector('[data-div]')
const button = document.querySelector('button')
const inputMin = document.querySelector('[data-min]')
const inputMax = document.querySelector('[data-max]')



const goods=[
    { id: 1, name: "Смартфон", price: 20000 },
    { id: 2, name: "Ноутбук", price: 50000 },
    { id: 3, name: "Наушники", price: 3000 }
];


let min, max;



button.addEventListener('click', displayItems)

function displayItems(){
    div.innerHTML = ""

     min = Number(inputMin.value.trim())
     max = Number(inputMax.value.trim())

    const items = filterPrice(min, max)
    if (items.length === 0){
        div.insertAdjacentHTML('beforeend', `<h3>Нет товаров в указанном ценовом диапазоне</h3>`)
    }

    const elem = items.map((item)=>{
        return `<div class="item">
            <h3>${item.name}</h3>
            <p>${item.price}</p>
        </div>`
    })

    div.innerHTML = elem.join('');
}

function filterPrice(min, max){
    return (goods.filter((item)=>{
        return item.price >= min && item.price <= max;
    }))
}

goods.map((item)=>{
    div.insertAdjacentHTML('beforeend', `<div class="item">
        <h3>${item.name}</h3>
        <p>${item.price}</p>
    </div>`)
})