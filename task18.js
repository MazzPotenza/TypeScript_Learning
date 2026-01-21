var CreditCardPayment = /** @class */ (function () {
    function CreditCardPayment() {
    }
    CreditCardPayment.prototype.pay = function (amount) {
        console.log("Paid ".concat(amount, " using Credit Card."));
    };
    return CreditCardPayment;
}());
var UPIpayment = /** @class */ (function () {
    function UPIpayment() {
    }
    UPIpayment.prototype.pay = function (amount) {
        console.log("Paid ".concat(amount, " using UPI."));
    };
    return UPIpayment;
}());
var creditCardPayment = new CreditCardPayment();
creditCardPayment.pay(100);
var upiPayment = new UPIpayment();
upiPayment.pay(50);
