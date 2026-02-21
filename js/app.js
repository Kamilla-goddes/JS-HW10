const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

function countItems(array, condition) {
    let count = 0;
    for (let el of array) if (condition(el)) count += 1;
    return count;
}

const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;

console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));


const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? 'Помилка: ділення на нуль' : a / b;

// Тестування
console.log(calculate(10, 5, add));      // 15
console.log(calculate(10, 5, subtract)); // 5
console.log(calculate(10, 5, multiply)); // 50
console.log(calculate(10, 5, divide));   // 2
console.log(calculate(10, 0, divide));   // Помилка: ділення на нуль



const repeatMessage = (times, messageCreator) => {
  for (let i = 0; i < times; i++) messageCreator(i);
};

repeatMessage(3, i => console.log(i));


// творче та додаткове завдання
const movies = ['Титанік', 'Зелена книга', 'Дьявол носить прада', 'FNAF'];

function processMovies(movies, action) {
  for (let i = 0; i < movies.length; i++) {
    action(movies[i], i);
  }
}

const printMovie = (movie, index) => console.log(`${index + 1}. ${movie}`);
const shoutMovie = (movie, index) => console.log(movie.toUpperCase());
const shortMovie = (movie, index) => { if (movie.length <= 7) console.log(movie); };

processMovies(movies, printMovie);
processMovies(movies, shoutMovie);
processMovies(movies, shortMovie);