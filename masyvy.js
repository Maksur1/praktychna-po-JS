// Завдання 1. Створення масиву
{
  let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
  console.log(colors);
  console.log(colors[0]);
  console.log(colors[2]);
  console.log(colors[colors.length - 1]);
  console.log(colors.length);
}

// Завдання 2. Зміна елементів масиву
{
  let numbers = [10, 20, 30, 40, 50];
  numbers[0] = 100;
  numbers[2] = 300;
  console.log(numbers); // [100, 20, 300, 40, 50]
}

// Завдання 3. Додавання та видалення елементів
{
  let fruits = ["Apple", "Banana", "Orange"];
  fruits.push("Kiwi");
  console.log(fruits);
  fruits.unshift("Mango");
  console.log(fruits);
  fruits.pop();
  console.log(fruits);
  fruits.shift();
  console.log(fruits);
}

// Завдання 4. Перебір масиву
{
  let numbers = [5, 10, 15, 20, 25];
  let sum = 0;
  for (let number of numbers) {
    console.log(number);
    sum += number;
  }
  console.log("Сума: " + sum);
}

// Завдання 5. Створення об'єкта
{
  let student = {
    name: "Олександр",
    surname: "Шевченко",
    age: 18,
    group: "КН-21",
    isStudent: true
  };
  console.log(student);
  console.log(student.name);
  console.log(student.surname);
  console.log(student.age);
  console.log(student.group);
  console.log(student.isStudent);
}

// Завдання 6. Робота з властивостями об'єкта
{
  let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
  };
  phone.model = "iPhone 16";
  phone.price = 35000;
  phone.color = "Black";
  phone.memory = 256;
  delete phone.price;
  console.log(phone); // { brand: "Apple", model: "iPhone 16", color: "Black", memory: 256 }
}

// Завдання 7. Масив об'єктів
{
  let products = [
    { name: "Laptop", price: 25000 },
    { name: "Phone", price: 15000 },
    { name: "Monitor", price: 8000 }
  ];
  for (let product of products) {
    console.log(product.name + " — " + product.price + " грн");
  }
}
