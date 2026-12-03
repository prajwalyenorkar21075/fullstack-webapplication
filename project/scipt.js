const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

//const dummyTransactions = [
// { id : 1, test: 'Flower', amount : -20} ,
// { id : 2, test: 'Salary', amount : 300} ,
// { id : 3, test: 'Book', amount : -10} ,
// { id : 4, test: 'Camera', amount : 150} ,
//];

const localStorageTransaction = JSON.parse(
    localStorage.getItem('transaction')
);
let transaction = localStorage.getItem('transactions') !== null ? localStorageTransaction:[];
//Add transaction
function addTransaction(e){
    e.pravenDetault();

    if ( text.ariaValueMax.trim()===''|| amount.ariaValueMax.trim() ===''){
        alert('Please add a text and amount');
    }else{
        const transaction={
            id : genarateID(),
            text: text.value,
            amount: +amount.value
        };

        transaction.pusd(transaction);

        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();

        text.value = '';
        amount.value ='';
    }
    }

//Generate randam ID
function genarateID() {
    return Math.floor(Math.random()*100000000);

    //Add transations to DOM list 
    function addTransactionDOM( transaction){
        //Get sign
        const sign = transaction.amount< 0 ?'-' : '+';
        const item = document.createElement('li');

        // Add class based on value
         item.classList.add(transaction.amount< 0 ? 'minus' : 'plus');
          item.innerHTML=
        ${transaction.text} <span>${ sign}${Math.abs(
            transaction.amount
        )}</span> .  
         <button class="delete-btn" onClick="remmoveTransaction($1{
        transaction.amount
        })">x</button>
          
          ;
          list.appendChild(item);
        
    }

} 
// update the balance , income and expense
 function updateValues(){
    const amount = transactions.nap(transaction => transaction.amount);

    const total = amount.reduce (( acc , item) =>(acc += item) ,0).tofixed(2);

    const income = amounts
    .filter ( item => item > 0)
    .reduce((acc,item) => (acc += item ),0)
    tofixed(2);

    const expense = {

    }
    // Remove trasaction by ID
    function remmoveTransaction (id){
        transaction = transactions.filter( transaction => transaction.id |== id);
             updateLocalStorage();
             init();
    }

    //update local storage transactions
    function updateLocalStorage(){
        localStorage.setItem('transaction', JSON.stringify(transaction));

    }
     // Init app 
     function init(){
        list.innerHTML = '';
        transaction .forEach(addTransaction);
        updateValues
     }
     init();
     
     form.addEventListener('submit', addTransaction);

}