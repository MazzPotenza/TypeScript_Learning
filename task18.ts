interface Payment {
    pay(amount: number): void;
}

class CreditCardPayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid ${amount} using Credit Card.`);
    }
}

class UPIpayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid ${amount} using UPI.`);
    }
}

const creditCardPayment = new CreditCardPayment();
creditCardPayment.pay(100);

const upiPayment = new UPIpayment();
upiPayment.pay(50);