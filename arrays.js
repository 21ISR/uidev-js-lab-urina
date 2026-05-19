const grades = [4, 5, 3, 5, 2, 4, 5, 3];
const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
console.log(average.toFixed(2));

const grades_2 = grades.filter(grade => grade > 3);
const grades_3 = grades_2.map(grade => `Оценка: ${grade}`);
console.log(grades_3);

const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"];
fruits.sort();
console.log(fruits.join(", "));

const products = [
    { name: "Ноутбук", price: 75000 },
    { name: "Мышь", price: 1500 },
    { name: "Монитор", price: 32000 },
    { name: "Клавиатура", price: 3500 },
    { name: "Наушники", price: 8000 }
];

const products_filter = products.filter(
    products => products.price < 10000
);
console.log(products_filter);

const name_product = products.map (
    product => product.name
);
console.log(name_product);

const total_price = products.reduce(
    (sum, product) => sum + product.price, 0
);
console.log(total_price);

const numbers = [12, 45, 7, 33, 18];
console.log(numbers.some(num => num > 40));
console.log(numbers.every(num => num > 5));