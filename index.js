//User Object with Methods

const user = {
    firstName: 'Gift',
    lastName: 'Donald',
    age: 40,
    address: {
        street: '245 Index St',
        city: 'Capetown',
        country: 'SouthAfrica'   
    },
    
    
    hobbies: ['reading', 'coding'],
    getFullName() {
        return `${this.firstName} ${this.lastName}`;    
    },
    incrementAge() {
        this.age += 1;
    },
    addHobby(hobby) {
        this.hobbies.push(hobby);
        
    },
    getAddress() {
        return `${this.address.street}, ${this.address.city}, ${this.address.country}`;
    }
};

//Example usage:
console.log(user.getFullName());
user.incrementAge();
console.log(user.age);
user.addHobby('swimming');
console.log(user.hobbies);
console.log(user.getAddress());


//Object destructuring
const person ={ name: 'Janet', age: 35, location: {city: `Abuja`, state: 'FCT'}};

// Renaming and default values 
const {name: fullName, age, occupation ='Nurse'} = person;
console.log(fullName, age, occupation);

// Nested destructuring
const { location: {city, state }} = person;
console.log(city, state);



// Array Destructuring
const numbers = [1, 2, 3, 4, 5];
const [first, ,third, ... rest] = numbers;
console.log(first, third, rest);



//Function Parameter Destructuring

function greet({ name, age }) {
    console.log(`Hello, ${name}! You are ${age} years old.`);
}
greet({name: `Richmond`, age: 30 });



// Spread Operator

// Merging objects
const obj1 = {a: 1, b: 2 };
const obj2 = {b: 3, c: 4 };
const merged = {...obj1, ...obj2 };
console.log(merged); 

//Cloning arrays
const arr =[1, 2, 3];
const clone = [...arr];
console.log(clone);