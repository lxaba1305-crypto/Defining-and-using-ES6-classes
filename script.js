
//Activity: Create Your Own Class

class book  {
    constructor(title, author, yearPublished) {
        this.title = title;
        this.author = author;
        this.yearPublished = yearPublished;
    }

    getSummary() {
            return `${this.title} by ${this.author} (published in ${this.yearPublished}).`;
        };
};

let book1 = new book('Secret Wars', 'Stan Lee', 1984);
let book2 = new book('One Piece', 'Eiichiro Oda', 1997);

console.log(book1.getSummary());
console.log(book2.getSummary());

//Activity: Create a Subclass
class ebook extends book {
    constructor(title, author, yearPublished, fileSize) {
        super(title, author, yearPublished);
        this.fileSize = fileSize;
    }
    download() {
        return `Downloading ${this.title} of size ${this.fileSize}MB.`;
    }
}

let ebook1 = new ebook('Sentry', 'Paul Jenkins', 2001, 5);
console.log(ebook1.getSummary());
console.log(ebook1.download());

//Additional Practice — Person & Employee
class person {
    constructor(name, age, location) {
        this.name = name;
        this.age = age;
        this.location = location;
    }

    updateLocation(newLocation) {
        this.location = newLocation;
        return `${this.name} has moved to ${this.location}.`;
    }
}

let person1 = new person('Jessica Jones', 32, 'New York');
console.log(person1.updateLocation('Los Angeles'));

class employee extends person {
    constructor(name, age, location, position, salary) {
        super(name, age, location);
        this.position = position;
        this.salary = salary;
    } 
    getEmployeeDetails() {
        return `${this.name} is a ${this.position} earning $${this.salary} per year.`;
    }
}

let employee1 = new employee('Luke Cage', 35, 'New York', 'Security Specialist', 75000);
console.log(employee1.getEmployeeDetails());
console.log(employee1.updateLocation('Chicago'));

        
