// classes
class Product {
    name: string;
    price: number;
    constructor(name: string, price: number) {
        this.name = name;
        this.price = price
    }
    displayInfo(): void {
        console.log(`Product Name: ${this.name}, Price: $${this.price}`);
    }
}
const product1 = new Product("Laptop", 999.99);
product1.displayInfo();

// classes with getter and setter
class BankAccount {
    private balance: number;
    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }
    get fetchBalance(): number {
        return this.balance;
    }
    set credBalance(newBalance: number) {
        this.balance = newBalance;
    }
}
const account = new BankAccount(1000);
console.log(account.fetchBalance);
account.credBalance = 1500;
console.log(account.fetchBalance);