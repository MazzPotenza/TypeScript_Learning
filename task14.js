// classes
var Product = /** @class */ (function () {
    function Product(name, price) {
        this.name = name;
        this.price = price;
    }
    Product.prototype.displayInfo = function () {
        console.log("Product Name: ".concat(this.name, ", Price: $").concat(this.price));
    };
    return Product;
}());
var product1 = new Product("Laptop", 999.99);
product1.displayInfo();
// classes with getter and setter
var BankAccount = /** @class */ (function () {
    function BankAccount(initialBalance) {
        this.balance = initialBalance;
    }
    Object.defineProperty(BankAccount.prototype, "fetchBalance", {
        get: function () {
            return this.balance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(BankAccount.prototype, "credBalance", {
        set: function (newBalance) {
            this.balance = newBalance;
        },
        enumerable: false,
        configurable: true
    });
    return BankAccount;
}());
var account = new BankAccount(1000);
console.log(account.fetchBalance);
account.credBalance = 1500;
console.log(account.fetchBalance);
