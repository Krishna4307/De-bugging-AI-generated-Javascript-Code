//============================================
//             AI generated Code with Bugs
// ============================================

// const products = [
//   { id: 1, name: "Laptop", price: 50000, stock: 5 },
//   { id: 2, name: "Mobile", price: 20000, stock: 10 },
//   { id: 3, name: "Headphones", price: 3000, stock: 8 }
// ];

// const orders = [
//   { orderId: 101, productId: 1, quantity: 2 },
//   { orderId: 102, productId: 2, quantity: 0 },
//   { orderId: 103, productId: 3, quantity: 3 },
//   { orderId: 104, productId: 1, quantity: 4 },
//   { orderId: 105, productId: 99, quantity: 1 }
// ];

// function processOrders(products, orders) {
//   const results = [];

//   orders.forEach((order) => {
//     const product = products.find(
//       (item) => item.id === order.productId
//     );

//     if (!product) {
//       results.push({
//         orderId: order.orderId,
//         status: "Rejected",
//         reason: "Product not found"
//       });
//     }

//     if (order.quantity < 0) {
//       results.push({
//         orderId: order.orderId,
//         status: "Rejected",
//         reason: "Invalid quantity"
//       });
//     }

//     if (product.stock >= order.quantity) {
//       const total = product.price * order.quantity;

//       const discount = total > 5000 ? total * 0.10 : 0;

//       const finalAmount = total - discount;

//       product.stock = product.stock - order.quantity;

//       results.push({
//         orderId: order.orderId,
//         status: "Success",
//         product: product.name,
//         total,
//         discount,
//         finalAmount,
//         remainingStock: product.stock
//       });
//     } else {
//       results.push({
//         orderId: order.orderId,
//         status: "Rejected",
//         reason: "Insufficient stock"
//       });
//     }
//   });

//   return results;
// }

// console.log(processOrders(products, orders));
// console.log("Updated products:", products);

// Your debugging requirements
// - Find all logical bugs.
// - Don't just fix the first error you notice.
// - Check whether rejected orders are accidentally processed.
// - Check boundary conditions for discounts.
// - Check whether invalid quantities can pass validation.
// - Check whether the original product data is modified.
// - Ensure every order produces exactly one result.
// - Preserve the existing application's purpose and structure.

// EXPECTED CODE :-
// ============

// [
//   {
//     orderId: 101,
//     status: "Success",
//     product: "Laptop",
//     total: 100000,
//     discount: 10000,
//     finalAmount: 90000,
//     remainingStock: 3
//   },
//   {
//     orderId: 102,
//     status: "Rejected",
//     reason: "Invalid quantity"
//   },
//   {
//     orderId: 103,
//     status: "Success",
//     product: "Headphones",
//     total: 9000,
//     discount: 900,
//     finalAmount: 8100,
//     remainingStock: 5
//   },
//   {
//     orderId: 104,
//     status: "Rejected",
//     reason: "Insufficient stock"
//   },
//   {
//     orderId: 105,
//     status: "Rejected",
//     reason: "Product not found"
//   }
// ]


//============================================
//           Code After Debugged
// ============================================

const products = [
    { id: 1, name: "Laptop", price: 50000, stock: 5 },
    { id: 2, name: "Mobile", price: 20000, stock: 10 },
    { id: 3, name: "Headphones", price: 3000, stock: 8 }
];

const orders = [
    { orderId: 101, productId: 1, quantity: 2 },
    { orderId: 102, productId: 2, quantity: 0 },
    { orderId: 103, productId: 3, quantity: 3 },
    { orderId: 104, productId: 1, quantity: 4 },
    { orderId: 105, productId: 99, quantity: 1 }
];

function processOrders(products, orders) {
    const results = [];
    orders.forEach((order) => {
        const product = products.find(
            (item) => item.id === order.productId
        );
        // console.log(product)

        if (!product) {
            results.push({
                orderId: order.orderId,
                status: "Rejected",
                reason: "Product not found"
            });
        }

        if (order.quantity <= 0) {
            results.push({
                orderId: order.orderId,
                status: "Rejected",
                reason: "Invalid quantity"
            });
            return;
        }

        if(product){
            if (product.stock >= order.quantity) {
                const total = product.price * order.quantity;
                const discount = total >= 5000 ? total * 0.10 : 0;
                const finalAmount = total - discount;
                product.stock = product.stock - order.quantity;
                results.push({
                    orderId: order.orderId,
                    status: "Success",
                    product: product.name,
                    total:total,
                    discount:discount,
                    finalAmount:finalAmount,
                    remainingStock: product.stock
                });
            }
            else {
                results.push({
                    orderId: order.orderId,
                    status: "Rejected",
                    reason: "Insufficient stock"
                });
            }
        }
        else{
            return;
        }
    });

    return results;
}
console.log(processOrders(products, orders));