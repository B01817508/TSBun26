// hello.ts
interface User {
    name: string;
    age: number;
    email: string;
}

function greetUser(user: User): string {
    return `Hello, ${user.name}! You are ${user.age} years old and your email is ${user.email}.`;
}

const user: User = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
};

console.log(greetUser(user));