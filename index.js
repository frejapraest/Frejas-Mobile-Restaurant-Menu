import { menuArray } from '/data.js'

const modal = document.getElementById('modal')
const modalForm = document.getElementById('modal-form')
let pricesArray = []

 

document.addEventListener('click', function(e){
    if(e.target.dataset.additem){
        handleAddItemBtn(e.target.dataset.additem)
        document.getElementById('your-order').classList.remove("hidden");
        document.getElementById('order-confirmation').innerHTML = ""
        document.getElementById('name').value = ""
        document.getElementById('card-number').value = ""
        document.getElementById('cvv').value = ""
    }
    
    else if(e.target.id === "order-btn"){
        modal.style.display = "block";
    }
    else if(e.target.id === "pay-btn"){
        if (modalForm.checkValidity()){
            modal.style.display = "none";
            e.preventDefault()
            document.getElementById('your-order').classList.add("hidden");
            renderOrderConfirmation()
            document.getElementById('order-confirmation').classList.remove("hidden");
            document.getElementById("your-order-items").innerHTML = ""
            pricesArray = []
            
            
        }   
        else{
            alert("Please fill out form before submitting")
        }
        
    }
    else if(e.target.dataset.removeitem){
        removeItem(e.target.dataset.removeitem)
    }
    
})

function handleAddItemBtn(menuItemId){
    
    const targetMenuitem = menuArray.filter(function(menuItem){
        return menuItem.id.toString() === menuItemId
    })[0]
    
     pricesArray.push(targetMenuitem.price)

    
 const priceSum = pricesArray.reduce((num, currentNumber) =>
    num + currentNumber
    ,0)
    
    document.getElementById("your-order-items").innerHTML += 
    `<div class="your-order-item-section">
        <div class="order-item-section">
            <div class="order-item-added">
                <p class="order-item-name">${targetMenuitem.name}</p>
                <button class="order-item-btn" id="remove-btn" data-removeitem="${menuItemId}">Remove</button>
            </div>
            <div>
                <p class="order-item-price price">$${targetMenuitem.price}</p>
            </div>
        </div>
    </div>`
    
    renderTotalPrice(priceSum)

    
}

function renderTotalPrice(totalPrice){
     document.getElementById('total-price-amount').innerHTML = `$${totalPrice}`
}

function removeItem(id){
    document.querySelector(`button[data-removeitem="${id}"]`).parentElement.parentElement.remove()
    
     const targetMenuitem = menuArray.filter(function(menuItem){
        return menuItem.id.toString() === id
    })[0]

    const priceToRemoveIndex = pricesArray.findIndex(function (price){
        return price === targetMenuitem.price
    })
    
    pricesArray.splice(priceToRemoveIndex, 1)
    
    let priceSum = pricesArray.reduce((num, currentNumber) =>
        num + currentNumber
        ,0)
        
  renderTotalPrice(priceSum)

 }
 

 
function getMenuItemHtml() {
    let menuHtml = ''
    
    menuArray.forEach(function(menuItem)  {
        menuHtml +=  `
            <div class="item">
                <div class="item-icon-text">
                    <h3 class="item-emoji">${menuItem.emoji}</h3>
                    <div class="item-text">
                        <h3 class="item-text-name">${menuItem.name}</h3>
                        <p class="item-text-ingredients">${menuItem.ingredients}</p>
                        <p class="item-text-price">$${menuItem.price}</p>
                    </div>
                </div>
                <button class="add-more-of-item-btn" id="add-more-of-item-btn" data-additem="${menuItem.id}">+</button>
            </div>
            <hr class="item-seperator">`
            
    })
    return menuHtml
}

function renderMenu(){
    document.getElementById("menu-item").innerHTML = getMenuItemHtml()
}

renderMenu()

function renderOrderConfirmation(){
    const nameValue = document.getElementById('name').value
    document.getElementById('order-confirmation').innerHTML += 
    `<div class="order-confirmation">
        <h3 class="order-confirmation-text">Thanks, ${nameValue}! Your order is on its way!</h3>
    </div>`          
}

