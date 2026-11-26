//============================================
//             AI generated Code with Bugs
// ============================================

// const products = [
//   { id: 1, name: "Laptop", price: 50000, stock: 5 },
//   { id: 2, name: "Mobile", price: 20000, stock: 10 },
//   { id: 3, name: "Mouse", price: 1000, stock: 8 }
// ];

// const cart = [
//   { productId: 1, quantity: 2 },
//   { productId: 2, quantity: 1 },
//   { productId: 3, quantity: 0 },
//   { productId: 99, quantity: 1 },
//   { productId: 1, quantity: 4 }
// ];

// function checkout(products, cart) {
//   let total = 0;
//   const orderDetails = [];

//   cart.forEach(item => {
//     const product = products.find(p => p.id === item.productId);

//     if (!product) {
//       orderDetails.push({
//         productId: item.productId,
//         status: "Rejected",
//         reason: "Product not found"
//       });
//     }

//     if (item.quantity < 0) {
//       orderDetails.push({
//         product: product.name,
//         status: "Rejected",
//         reason: "Invalid quantity"
//       });
//     }

//     if (product.stock >= item.quantity) {
//       const amount = product.price * item.quantity;
//       total += amount;

//       product.stock -= item.quantity;

//       orderDetails.push({
//         product: product.name,
//         quantity: item.quantity,
//         amount,
//         status: "Success"
//       });
//     } else {
//       orderDetails.push({
//         product: product.name,
//         status: "Rejected",
//         reason: "Insufficient stock"
//       });
//     }
//   });

//   return {
//     orderDetails,
//     total,
//     products
//   };
// }
                // ===========================
                //      Expected Output :-
                // ===========================
// {
//   orderDetails: [
//     {
//       product: "Laptop",
//       quantity: 2,
//       amount: 100000,
//       status: "Success"
//     },
//     {
//       product: "Mobile",
//       quantity: 1,
//       amount: 20000,
//       status: "Success"
//     },
//     {
//       product: "Mouse",
//       status: "Rejected",
//       reason: "Invalid quantity"
//     },
//     {
//       productId: 99,
//       status: "Rejected",
//       reason: "Product not found"
//     },
//     {
//       product: "Laptop",
//       status: "Rejected",
//       reason: "Insufficient stock"
//     }
//   ],
//   total: 120000,
//   updatedProducts: [
//     { id: 1, name: "Laptop", price: 50000, stock: 3 },
//     { id: 2, name: "Mobile", price: 20000, stock: 9 },
//     { id: 3, name: "Mouse", price: 1000, stock: 8 }
//   ]
// }


//============================================
//           Code After Debugged
// ============================================

const products = [
    { id: 1, name: "Laptop", price: 50000, stock: 5 },
    { id: 2, name: "Mobile", price: 20000, stock: 10 },
    { id: 3, name: "Mouse", price: 1000, stock: 8 }
];

const cart = [
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 1 },
    { productId: 3, quantity: 0 },
    { productId: 99, quantity: 1 },
    { productId: 1, quantity: 4 }
];

function checkout(products, cart) {
    let total = 0;
    const orderDetails = [];

    cart.forEach(item => {
        const product = products.find(p => p.id === item.productId);

        if (!product) {
            orderDetails.push({
                productId: item.productId,
                status: "Rejected",
                reason: "Product not found"
            });
        }

        if(item.quantity <= 0) {
            orderDetails.push({
                product: product.name,
                status: "Rejected",
                reason: "Invalid quantity"
            });
            return;
        }
            
        if(product){
            if (product.stock >= item.quantity) {
                const amount = product.price * item.quantity;
                total += amount;

                product.stock -= item.quantity;

                orderDetails.push({
                    product: product.name,
                    quantity: item.quantity,
                    amount,
                    status: "Success"
                });
            } 
            else {
                orderDetails.push({
                    product: product.name,
                    status: "Rejected",
                    reason: "Insufficient stock"
                });
            }
        }
        else{
            return;
        }
    });

    return {
        orderDetails,
        total,
        products
    };
}
console.log(checkout(products,cart))