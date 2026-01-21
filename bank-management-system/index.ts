// interface for account operations
interface AccountOperations {
    deposit(amount: number): void;
    withdraw(amount: number): void;
}

// abstract class for bank accounts
abstract class BankAccount implements AccountOperations {
    readonly accountNumber: number;
    protected balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
    }

    abstract withdraw(amount: number): void;

    getBalance(): number {
        return this.balance;
    }
}

class SavingsAccount extends BankAccount {
  withdraw(amount: number): void {
    if (amount <= this.balance) {
      this.balance -= amount;
    }
  }
}

class CurrentAccount extends BankAccount {
  withdraw(amount: number): void {
    this.balance -= amount + 100; // service charge
  }
}

// Example usage:
const savings = new SavingsAccount(123456789, 1000);
savings.deposit(500);
savings.withdraw(200);
console.log(`Savings Account Balance: ${savings.getBalance()}`);
const current = new CurrentAccount(987654321, 2000);
current.deposit(500);
current.withdraw(200);
console.log(`Current Account Balance: ${current.getBalance()}`);
