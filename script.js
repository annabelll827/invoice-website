let products = [];
let total = 0;


function addProduct(){

    let name = document.getElementById("productName").value;
    let price = Number(document.getElementById("price").value);
    let quantity = Number(document.getElementById("quantity").value);


    if(name === "" || price === 0 || quantity === 0){
        alert("تکایە هەموو خانەکان پڕ بکەوە");
        return;
    }


    let sum = price * quantity;


    let product = {
        name:name,
        price:price,
        quantity:quantity,
        sum:sum
    };


    products.push(product);

    showProducts();


    document.getElementById("productName").value="";
    document.getElementById("price").value="";
    document.getElementById("quantity").value="";

}



function showProducts(){

    let table = document.getElementById("invoiceTable");

    table.innerHTML="";

    total = 0;


    products.forEach((product,index)=>{

        total += product.sum;


        table.innerHTML += `
        <tr>
            <td>${product.name}</td>
            <td>$${product.price}</td>
            <td>${product.quantity}</td>
            <td>$${product.sum}</td>
            <td>
                <button onclick="deleteProduct(${index})">
                    سڕینەوە
                </button>
            </td>
        </tr>
        `;

    });


    document.getElementById("total").innerHTML = total;

}



function deleteProduct(index){

    products.splice(index,1);

    showProducts();

}



function printInvoice(){

    window.print();

}
