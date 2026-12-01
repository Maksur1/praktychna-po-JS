// ===== Завдання 1. Парне чи непарне =====
{
  const input = prompt('Введіть ціле число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const n = Number(input);

    if (!Number.isInteger(n)) {
      console.log('Потрібно ввести ціле число');
    } else if (n % 2 === 0) {
      console.log(`Число ${n} парне`);
    } else {
      console.log(`Число ${n} непарне`);
    }
  }
}

// ===== Завдання 2. Знак числа =====
{
  const input = prompt('Введіть число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const n = Number(input);

    if (Number.isNaN(n)) {
      console.log('Потрібно ввести число');
    } else if (n > 0) {
      console.log(`Число ${n} додатне`);
    } else if (n < 0) {
      console.log(`Число ${n} від'ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}

// ===== Завдання 3. Більше з двох чисел =====
{
  const inputA = prompt('Введіть перше число:');
  const inputB = inputA === null ? null : prompt('Введіть друге число:');

  if (inputA === null || inputB === null) {
    console.log('Введення скасовано');
  } else if (inputA.trim() === '' || inputB.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const a = Number(inputA);
    const b = Number(inputB);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log('Потрібно ввести числа');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}

// ===== Завдання 4. Рівень навчальних досягнень =====
{
  const input = prompt('Введіть оцінку (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const grade = Number(input);

    if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (grade <= 3) {
      console.log('Початковий рівень');
    } else if (grade <= 6) {
      console.log('Середній рівень');
    } else if (grade <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}

// ===== Завдання 5. Пора року =====
{
  const input = prompt('Введіть номер місяця (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const month = Number(input);

    if (!Number.isInteger(month) || month < 1 || month > 12) {
      console.log('Такого місяця немає');
    } else if (month === 12 || month === 1 || month === 2) {
      console.log('Зима');
    } else if (month >= 3 && month <= 5) {
      console.log('Весна');
    } else if (month >= 6 && month <= 8) {
      console.log('Літо');
    } else {
      console.log('Осінь');
    }
  }
}

// ===== Завдання 6. Порада щодо одягу =====
{
  const input = prompt('Введіть температуру повітря, °C:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const t = Number(input);

    if (Number.isNaN(t)) {
      console.log('Потрібно ввести число');
    } else if (t < -10) {
      console.log('Дуже холодно, краще залишитися вдома');
    } else if (t <= 0) {
      console.log('Зимова куртка, шапка й рукавиці');
    } else if (t <= 10) {
      console.log('Демісезонна куртка');
    } else if (t <= 20) {
      console.log('Светр або вітровка');
    } else {
      console.log('Футболка');
    }
  }
}

// ===== Завдання 7. Високосний рік =====
{
  const input = prompt('Введіть рік:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const year = Number(input);

    if (!Number.isInteger(year) || year <= 0) {
      console.log('Рік має бути додатним цілим числом');
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

      if (isLeap) {
        console.log(`${year} — високосний рік`);
      } else {
        console.log(`${year} — звичайний рік`);
      }
    }
  }
}

// ===== Завдання 8. Квиток у кіно =====
{
  const input = prompt('Введіть вік:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const age = Number(input);

    if (!Number.isInteger(age) || age < 0) {
      console.log('Вік має бути цілим невід\'ємним числом');
    } else {
      const isWeekend = confirm('Сьогодні вихідний?');
      const isStudent = confirm('Ви студент?');

      const basePrice = isWeekend ? 200 : 150;
      const isReduced = (age >= 6 && age <= 17) || age >= 60; // знижка 30 %

      let price;

      if (age < 6) {
        price = 0;
      } else if (isReduced) {
        // 30 % більша за 20 %, тому для тих, хто підходить під обидві знижки, діє вона
        price = (basePrice * 70) / 100;
      } else if (isStudent) {
        price = (basePrice * 80) / 100;
      } else {
        price = basePrice;
      }

      console.log(`Ціна квитка: ${price} грн`);
    }
  }
}

// ===== Завдання 9. Вхід до системи =====
{
  const LOGIN = 'student';
  const PASSWORD = 'js2026';

  const loginInput = prompt('Введіть логін:');

  if (loginInput === null) {
    console.log('Вхід скасовано');
  } else if (loginInput.trim() === '') {
    console.log('Логін не може бути порожнім');
  } else if (loginInput.trim().toLowerCase() !== LOGIN) {
    console.log('Користувача не знайдено');
  } else {
    const passwordInput = prompt('Введіть пароль:');

    if (passwordInput === null) {
      console.log('Вхід скасовано');
    } else if (passwordInput !== PASSWORD) {
      console.log('Неправильний пароль');
    } else {
      console.log(`Вітаємо, ${LOGIN}!`);
    }
  }
}

// ===== Завдання 10. Трикутник =====
{
  const inputA = prompt('Введіть довжину сторони a:');
  const inputB = inputA === null ? null : prompt('Введіть довжину сторони b:');
  const inputC = inputB === null ? null : prompt('Введіть довжину сторони c:');

  if (inputA === null || inputB === null || inputC === null) {
    console.log('Введення скасовано');
  } else if (inputA.trim() === '' || inputB.trim() === '' || inputC.trim() === '') {
    console.log('Ви ввели не всі значення');
  } else {
    const a = Number(inputA);
    const b = Number(inputB);
    const c = Number(inputC);

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      console.log('Сторони мають бути додатними числами');
    } else {
      const exists = a < b + c && b < a + c && c < a + b;

      if (!exists) {
        console.log('Трикутник з такими сторонами не існує');
      } else {
        let kind;

        if (a === b && b === c) {
          kind = 'Рівносторонній';
        } else if (a === b || b === c || a === c) {
          kind = 'Рівнобедрений';
        } else {
          kind = 'Різносторонній';
        }

        const isRight = a * a + b * b === c * c || a * a + c * c === b * b || b * b + c * c === a * a;

        if (isRight) {
          console.log(`${kind} трикутник, прямокутний`);
        } else {
          console.log(`${kind} трикутник`);
        }
      }
    }
  }
}

// ===== Завдання 11. Кошик і тернарний оператор =====
{
  const countInput = prompt('Введіть кількість товарів у кошику:');
  const sumInput = countInput === null ? null : prompt('Введіть суму замовлення, грн:');

  if (countInput === null || sumInput === null) {
    console.log('Введення скасовано');
  } else if (countInput.trim() === '' || sumInput.trim() === '') {
    console.log('Ви ввели не всі значення');
  } else {
    const count = Number(countInput);
    const sum = Number(sumInput);

    if (!Number.isInteger(count) || count < 0) {
      console.log('Кількість має бути цілим невід\'ємним числом');
    } else if (Number.isNaN(sum) || sum < 0) {
      console.log('Сума має бути невід\'ємним числом');
    } else {
      const lastDigit = count % 10;
      const lastTwoDigits = count % 100;

      let word;

      if (lastDigit === 1 && lastTwoDigits !== 11) {
        word = 'товар';
      } else if (lastDigit >= 2 && lastDigit <= 4 && !(lastTwoDigits >= 12 && lastTwoDigits <= 14)) {
        word = 'товари';
      } else {
        word = 'товарів';
      }

      console.log(`У кошику ${count} ${word}`);
      console.log(`Доставка: ${sum >= 1000 ? 'безкоштовна' : '80 грн'}`);
    }
  }
}

// ===== Завдання 12. Знайдіть і виправте помилки =====

// а)
{
  // ПОМИЛКА: 18 <= age <= 60 обчислюється зліва направо: спочатку 18 <= 75 дає true,
  // а потім true (тобто 1) порівнюється з 60 — і 1 <= 60 істинне. Тому умова
  // спрацьовує для будь-якого віку від 18 і вище, навіть для 75.
  // Діапазон потрібно записувати двома порівняннями, з'єднаними через &&.
  const age = 75;

  if (age >= 18 && age <= 60) {
    console.log('Робочий вік');
  }
}

// б)
{
  // ПОМИЛКА: у дужках if стоїть оператор присвоєння =, а не порівняння.
  // Вираз role = 'admin' присвоює змінній 'admin' і повертає непорожній рядок
  // (truthy), тому умова завжди істинна, а роль користувача перезаписується.
  // Потрібно порівнювати через ===.
  let role = 'user';

  if (role === 'admin') {
    console.log('Панель адміністратора');
  }
}

// в)
{
  // ПОМИЛКА: 0 є falsy-значенням, тому if (count) хибне для count = 0
  // і виводиться «Кількість не вказано», хоча 0 — коректна кількість.
  // Потрібно порівнювати явно: чи значення взагалі задане (не undefined і не null).
  const count = 0;

  if (count !== undefined && count !== null) {
    console.log(`На складі: ${count}`);
  } else {
    console.log('Кількість не вказано');
  }
}

// г)
{
  // ПОМИЛКА: у if немає фігурних дужок, тому до умови належить лише перший рядок.
  // Другий console.log виконується завжди, незалежно від isAdmin (відступ нічого не означає),
  // тож повідомлення про видалення з'являється і для не-адміністратора.
  // Потрібно взяти обидва рядки у фігурні дужки.
  const isAdmin = false;

  if (isAdmin) {
    console.log('Доступ дозволено');
    console.log('Усі записи видалено');
  }
}

// ґ)
{
  // ПОМИЛКА: неправильний порядок гілок. Умова score >= 60 перевіряється першою
  // і для 95 істинна, тому спрацьовує лише вона («Задовільно»), а решта гілок
  // ніколи не виконується. Гілки з найсуворішими умовами мають іти першими.
  const score = 95;

  if (score >= 90) {
    console.log('Відмінно');
  } else if (score >= 75) {
    console.log('Добре');
  } else if (score >= 60) {
    console.log('Задовільно');
  }
}

// д)
{
  // ПОМИЛКА: Number(...) повертає число, а порівняння відбувається зі строгою рівністю
  // === з рядком '5'. Числа й рядки мають різні типи, тому 5 === '5' завжди false
  // і «Правильно!» ніколи не виводиться. Потрібно порівнювати число з числом.
  const answer = Number(prompt('Скільки буде 2 + 3?'));

  if (answer === 5) {
    console.log('Правильно!');
  }
}

// ===== Завдання 13. Закони де Моргана та іменовані умови =====
{
  // а) !(age >= 18 && hasTicket)  →  age < 18 || !hasTicket
  let age;
  let hasTicket;

  age = 20; hasTicket = true;
  console.log('а)', age, hasTicket, !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  age = 20; hasTicket = false;
  console.log('а)', age, hasTicket, !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  age = 15; hasTicket = true;
  console.log('а)', age, hasTicket, !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  age = 15; hasTicket = false;
  console.log('а)', age, hasTicket, !(age >= 18 && hasTicket), age < 18 || !hasTicket);

  // б) !(isWeekend || isHoliday)  →  !isWeekend && !isHoliday
  let isWeekend;
  let isHoliday;

  isWeekend = true; isHoliday = true;
  console.log('б)', isWeekend, isHoliday, !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  isWeekend = true; isHoliday = false;
  console.log('б)', isWeekend, isHoliday, !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  isWeekend = false; isHoliday = true;
  console.log('б)', isWeekend, isHoliday, !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  isWeekend = false; isHoliday = false;
  console.log('б)', isWeekend, isHoliday, !(isWeekend || isHoliday), !isWeekend && !isHoliday);

  // в) !(x > 0 && x < 10)  →  x <= 0 || x >= 10
  let x;

  x = -1;
  console.log('в)', x, !(x > 0 && x < 10), x <= 0 || x >= 10);
  x = 0;
  console.log('в)', x, !(x > 0 && x < 10), x <= 0 || x >= 10);
  x = 5;
  console.log('в)', x, !(x > 0 && x < 10), x <= 0 || x >= 10);
  x = 10;
  console.log('в)', x, !(x > 0 && x < 10), x <= 0 || x >= 10);
  x = 12;
  console.log('в)', x, !(x > 0 && x < 10), x <= 0 || x >= 10);
}

{
  // Іменовані умови
  const user = { age: 25, balance: 500, isBlocked: false };
  const price = 300;

  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;

  if (isAdult && canAfford && isActive) {
    console.log('Можна купити');
  }
}

// ===== Завдання 14. Індекс маси тіла =====
{
  const weightInput = prompt('Введіть вагу, кг:');
  const heightInput = weightInput === null ? null : prompt('Введіть зріст, см:');

  if (weightInput === null || heightInput === null) {
    console.log('Введення скасовано');
  } else if (weightInput.trim() === '' || heightInput.trim() === '') {
    console.log('Ви ввели не всі значення');
  } else {
    const weight = Number(weightInput);
    const height = Number(heightInput);

    if (Number.isNaN(weight) || weight < 20 || weight > 300) {
      console.log('Вага має бути від 20 до 300 кг');
    } else if (Number.isNaN(height) || height < 50 || height > 250) {
      console.log('Зріст має бути від 50 до 250 см');
    } else {
      const heightM = height / 100;
      const bmi = weight / (heightM * heightM);
      const bmiRounded = bmi.toFixed(1);

      if (bmi < 18.5) {
        console.log(`ІМТ ${bmiRounded} — недостатня вага`);
      } else if (bmi < 25) {
        console.log(`ІМТ ${bmiRounded} — норма`);
      } else if (bmi < 30) {
        console.log(`ІМТ ${bmiRounded} — надлишкова вага`);
      } else {
        console.log(`ІМТ ${bmiRounded} — ожиріння`);
      }
    }
  }
}

// ===== Завдання 15. Координатна площина =====
{
  const xInput = prompt('Введіть координату x:');
  const yInput = xInput === null ? null : prompt('Введіть координату y:');

  if (xInput === null || yInput === null) {
    console.log('Введення скасовано');
  } else if (xInput.trim() === '' || yInput.trim() === '') {
    console.log('Ви ввели не всі значення');
  } else {
    const x = Number(xInput);
    const y = Number(yInput);

    if (Number.isNaN(x) || Number.isNaN(y)) {
      console.log('Координати мають бути числами');
    } else if (x === 0 && y === 0) {
      console.log('Початок координат');
    } else if (x === 0) {
      console.log('Точка лежить на осі Y');
    } else if (y === 0) {
      console.log('Точка лежить на осі X');
    } else if (x > 0 && y > 0) {
      console.log('I чверть');
    } else if (x < 0 && y > 0) {
      console.log('II чверть');
    } else if (x < 0 && y < 0) {
      console.log('III чверть');
    } else {
      console.log('IV чверть');
    }
  }
}

// ===== Завдання 16. Вартість доставки =====
{
  const weightInput = prompt('Введіть вагу посилки, кг (0–30):');
  const zoneInput = weightInput === null ? null : prompt('Введіть зону доставки (1 — місто, 2 — область, 3 — Україна):');
  const sumInput = zoneInput === null ? null : prompt('Введіть суму замовлення, грн:');

  if (weightInput === null || zoneInput === null || sumInput === null) {
    console.log('Введення скасовано');
  } else if (weightInput.trim() === '' || zoneInput.trim() === '' || sumInput.trim() === '') {
    console.log('Ви ввели не всі значення');
  } else {
    const weight = Number(weightInput);
    const zone = Number(zoneInput);
    const sum = Number(sumInput);

    if (Number.isNaN(weight) || weight < 0 || weight > 30) {
      console.log('Вага має бути від 0 до 30 кг');
    } else if (zone !== 1 && zone !== 2 && zone !== 3) {
      console.log('Зона має бути 1, 2 або 3');
    } else if (Number.isNaN(sum) || sum < 0) {
      console.log('Сума має бути невід\'ємним числом');
    } else {
      const isUrgent = confirm('Потрібна термінова доставка?');

      let cost;

      if (zone === 1) {
        cost = 60;
      } else if (zone === 2) {
        cost = 90;
      } else {
        cost = 120;
      }

      if (weight > 2) {
        cost = cost + Math.ceil(weight - 2) * 10;
      }

      if (isUrgent) {
        cost = cost * 1.5;
      }

      if (sum >= 2000 && !isUrgent) {
        cost = 0;
      }

      console.log(`Вартість доставки: ${cost} грн`);
    }
  }
}

// ===== Завдання 17. Камінь, ножиці, папір =====
{
  const input = prompt('Ваш вибір (камінь, ножиці або папір):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const user = input.trim().toLowerCase();

    if (user !== 'камінь' && user !== 'ножиці' && user !== 'папір') {
      console.log('Потрібно ввести: камінь, ножиці або папір');
    } else {
      const random = Math.floor(Math.random() * 3); // 0, 1 або 2
      const computer = random === 0 ? 'камінь' : random === 1 ? 'ножиці' : 'папір';
      // Для перевірки всіх варіантів тимчасово задайте вибір комп'ютера вручну, наприклад:
      // const computer = 'ножиці';

      console.log(`Ваш вибір: ${user}`);
      console.log(`Вибір комп'ютера: ${computer}`);

      const userWins =
        (user === 'камінь' && computer === 'ножиці') ||
        (user === 'ножиці' && computer === 'папір') ||
        (user === 'папір' && computer === 'камінь');

      if (user === computer) {
        console.log('Нічия');
      } else if (userWins) {
        console.log('Ви перемогли');
      } else {
        console.log('Переміг комп\'ютер');
      }
    }
  }

  // Пояснення: вкладений тернарний оператор у цьому прикладі ще читається, бо всі гілки
  // однотипні й прості: кожна перевіряє те саме значення random проти константи й повертає
  // готовий рядок, а варіантів лише три, тож запис виглядає як таблиця відповідностей.
  // У більшості інших випадків його краще замінити на if, бо з кожним рівнем вкладеності
  // умови, що перевіряються, і результати стають менш помітними, важче побачити, до якої
  // умови належить яке значення, складніше налагоджувати й додавати нові гілки, а в if
  // кожна гілка записана окремим блоком і читається згори донизу.
}
