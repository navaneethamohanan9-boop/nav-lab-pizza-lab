    function showWelcomeMessage(){
    return "Welcome to Mario's Pizza!";
        
        }
    function calculatePizzaPrice(pizzaPrice,quantity){
        return pizzaPrice*quantity
       
      }
    function greetCustomer(customerName,pizzaPrice,quantity){
    console.log(`'Hello'${customerName} ${showWelcomeMessage()} `); 
    console.log(`Your order price is $ ${calculatePizzaPrice(pizzaPrice, quantity)}`);
    
   }

   greetCustomer("John!",12, 3);
  
function getDiscount(totalPrice){
    if(totalPrice<30){
        return 0;
     } 
     else if(totalPrice<=49.99){
        return 5;
     }
     else if(totalPrice<=99.99){
        return 10;
     }else{
        return 15;
     }
}
console.log(`discount amount is ${getDiscount(36)}`);  


function calculateFinalPrice(totalPrice, discount){
        let discountAmount =   totalPrice *(discount/100);
        return  totalPrice - discountAmount;
}
console.log(`final prices is ${calculateFinalPrice(36, 5)}`);

const menu = [
  { name: "Margherita", price: 10, vegetarian: true },
  { name: "Pepperoni", price: 13, vegetarian: false },
  { name: "Four Cheese", price: 14, vegetarian: true },
  { name: "BBQ Chicken", price: 15, vegetarian: false },
  { name: "Vegetarian", price: 12, vegetarian: true }
];

function displayMenu(menu){
    for(i=0;i<menu.length;i++){
        console.log(menu[i].name +"-"+ menu[i].price); 
    }

}
displayMenu(menu);

function findPizza(menu, pizzaName){
    for(let i=0;i<menu.length;i++){
        if(menu[i].name===pizzaName){
            return menu[i];
        }
       
    }
    
    return null;
    

}
const pizza = findPizza(menu,"Pepperoni");
console.log(pizza);
