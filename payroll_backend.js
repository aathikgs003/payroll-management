function calculateSalary(basic) {
    let hra = basic * 0.2;
    let da = basic * 0.1;
    let tax = basic * 0.05;
    let netSalary = basic + hra + da - tax;
    return netSalary;
}

// Example usage
console.log("Net Salary:", calculateSalary(50000));
