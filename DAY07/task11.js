//============================================
//             AI generated Code with Bugs
// ============================================

// const employees = [
//   { id: 1, name: "Rahul", salary: 30000, attendance: 25 },
//   { id: 2, name: "Priya", salary: 40000, attendance: 20 },
//   { id: 3, name: "Arjun", salary: 25000, attendance: 15 },
//   { id: 4, name: "Sneha", salary: 50000, attendance: 26 }
// ];

// function calculatePayroll(employees) {
//   const payroll = [];
//   let totalSalary = 0;

//   employees.forEach(employee => {
//     let bonus = 0;
//     let deduction = 0;

//     if (employee.attendance >= 25) {
//       bonus = employee.salary * 0.10;
//     }

//     if (employee.attendance <= 20) {
//       deduction = employee.salary * 0.05;
//     }

//     const finalSalary = employee.salary + bonus + deduction;

//     totalSalary += finalSalary;

//     payroll.push({
//       id: employee.id,
//       name: employee.name,
//       salary: employee.salary,
//       bonus,
//       deduction,
//       finalSalary
//     });
//   });

//   const highestPaid = payroll.reduce((highest, employee) => {
//     return employee.finalSalary < highest.finalSalary ? employee : highest;
//   });

//   return {
//     payroll,
//     totalSalary,
//     highestPaid,
//     employees
//   };
// }

// Requirements:
// 1. Employees with attendance of 25 or more receive a 10% bonus.
// 2. Employees with attendance below 20 receive a 5% salary deduction.
// 3. Attendance of exactly 20 must not receive a deduction.
// 4. Deduction must reduce the final salary, not increase it.
// 5. Calculate total salary after bonus and deduction.
// 6. Find the highest-paid employee correctly.
// 7. Return updated payroll information.
// 8. Do not mutate the original employees array.
// 9. Handle an empty employee array safely.

// Expected output:
// {
//   payroll: [
//     {id: 1,name: "Rahul",salary: 30000,bonus: 3000,deduction: 0,finalSalary: 33000},
//     {id: 2,name: "Priya",salary: 40000,bonus: 0,deduction: 0,finalSalary: 40000},
//     {id: 3,name: "Arjun",salary: 25000,bonus: 0,deduction: 1250,finalSalary: 23750},
//     {id: 4,name: "Sneha",salary: 50000,bonus: 5000,deduction: 0,finalSalary: 55000}
//   ],
//   totalSalary: 151750,
//   highestPaid: {
//     id: 4,
//     name: "Sneha",
//     finalSalary: 55000
//   }
// }
//============================================
//           Code After Debugged
// ============================================
const employees = [
    { id: 1, name: "Rahul", salary: 30000, attendance: 25 },
    { id: 2, name: "Priya", salary: 40000, attendance: 20 },
    { id: 3, name: "Arjun", salary: 25000, attendance: 15 },
    { id: 4, name: "Sneha", salary: 50000, attendance: 26 }
];
function calculatePayroll(employees) {
    const payroll = [];
    let totalSalary = 0;

    employees.forEach(employee => {
        let bonus = 0;
        let deduction = 0;

        if (employee.attendance >= 25) {
            bonus = employee.salary * 0.10;
        }

        if (employee.attendance < 20) {
            deduction = employee.salary * 0.05;
        }

        const finalSalary = employee.salary + bonus - deduction;
        totalSalary += finalSalary;
        payroll.push({
            id: employee.id,
            name: employee.name,
            salary: employee.salary,
            bonus,
            deduction,
            finalSalary
        });
    });

    console.log("payroll",payroll)
    const highestPaidMember = payroll.reduce((highest, employee) => {
        return employee.finalSalary < highest.finalSalary ? highest : employee;
    },payroll[0]);

    const highestPaid={
        id:highestPaidMember.id,
        name:highestPaidMember.name,
        finalSalary:highestPaidMember.finalSalary
    }

    return {
        payroll,
        totalSalary,
        highestPaid,
    };
}
console.log(calculatePayroll(employees))