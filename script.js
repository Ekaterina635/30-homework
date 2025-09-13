//1
class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }

  getInfo() {
    return `${this.title} — ${this.author}, ${this.pages} стр.`;
  }
}

const book1 = new Book("1984", "George Orwell", 328);
console.log(book1.getInfo()); 

//2
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  displayInfo() {
    console.log(`Имя: ${this.name}, Email: ${this.email}`);
  }
}

const user1 = new User("Alice", "alice@example.com");
const user2 = new User("Bob", "bob@example.com");

user1.displayInfo(); 
user2.displayInfo(); 

//3
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this._height = height; 
  }
  get perimeter() {
    return 2 * (this.width + this._height);
  }
  set height(value) {
    if (value > 0) {
      this._height = value;
    } else {
      console.error("Ошибка: высота должна быть больше 0");
    }
  }
  get height() {
    return this._height;
  }
};

const rect = new Rectangle(10, 5);
console.log(rect.perimeter); 

rect.height = 15;
console.log(rect.perimeter); 

rect.height = -3; 
console.log(rect.height); 
