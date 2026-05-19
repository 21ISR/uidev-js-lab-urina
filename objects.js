console.log('Задание 1:');
const book = {
    title: "Мастер и Маргарита",
    author: "Булгаков М.А.",
    year: 1967,
    pages: 480,
    available: true,

    info() {
        return `«${this.title}», ${this.author}, ${this.year} г., ${this.pages} стр.`;
    }
};
console.log(book.info());

console.log('');
console.log('Задание 2:');
const {
    title,
    author,
    rating = 0
} = book;

console.log(title);
console.log(author);
console.log(rating);

console.log('');
console.log('Задание 3:');
const students = [
    { name: "Анна", grade: 4.8, passed: true },
    { name: "Борис", grade: 2.9, passed: false },
    { name: "Вера", grade: 3.5, passed: true },
    { name: "Григорий", grade: 4.1, passed: true },
    { name: "Дарья", grade: 2.5, passed: false },
];

const students_passed = students
.filter(student => student.passed)
.map(student => student.name);
console.log(students_passed);

const excellent_student = students.find(
    student => student.grade > 4.5
);
console.log(excellent_student);

const average_grade = students.reduce(
    (sum, student) => sum + student.grade, 0
) / students.length;
console.log(average_grade.toFixed(2));

console.log('');
console.log('Задание 4:');

function mergeUsers(user1, user2) {
    return {
        ...user1,
        ...user2
    };
};

const u1 = { name: "Иван", age: 20, city: "Казань" };
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" };
console.log(mergeUsers(u1, u2));

console.log('');
console.log('Задание 5:');

function countByField(arr, field) {
    return arr.reduce((acc, item) => {
        const key = item[field];
        if (acc[key]) {
            acc[key]++;
        } else {
            acc[key] = 1;
        }
        return acc;
    }, {});
};
console.log(countByField(students, "passed"));