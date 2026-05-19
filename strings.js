const sentence = "  javascript — это просто!  ";
const trimmed = sentence.trim();
const result = trimmed[0].toUpperCase()+trimmed.slice(1);
console.log(result);

const surname = "Иванов";
const name = "Иван";
const group = "ИСР-21";
const ball = 4.75;
console.log(`Студент ${surname} ${name}, группа ${group}, средний балл: ${ball}`);

const date = "2025-03-15";
const parts = date.split("-");
const date_2 = `${parts[2]}.${parts[1]}.${parts[0]}`;
console.log(date_2);

const a = "Node.js разработчик";
console.log(a.startsWith("Node"));
console.log(a.endsWith("разработчик"));

const number = 42;
console.log(String(number).padStart(8, "0"));