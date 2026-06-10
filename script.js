class BankAccount {
  constructor () {
    this.balance = 0;
    this.transactions = []
  }
  deposit (amount) {
    if (amount > 0) {
      this.transactions.push({
        type: "deposit",
        amount: amount
      })
      this.balance += amount
      return `Successfully deposited $${amount}. New balance: $${this.balance}`
    }
    else {
      return "Deposit amount must be greater than zero."
    }
  }
  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.transactions.push({
        type: "withdraw",
        amount: amount
      })
      this.balance -= amount
      return `Successfully withdrew $${amount}. New balance: $${this.balance}`
    }
    else {
      return "Insufficient balance or invalid amount."
    }
  }
  checkBalance () {
    return `Current balance: $${this.balance}`
  }
  listAllDeposits() {
    const amounts = this.transactions.filter(transaction => transaction.type === "deposit").map(transaction => transaction.amount)
    return `Deposits: ${amounts.join(",")}` 
  }
  listAllWithdrawals() {
    const amounts = this.transactions.filter(transaction => transaction.type === "withdraw").map(transaction => transaction.amount)
    return `Withdrawals: ${amounts.join(",")}` 
  }
}

const myAccount = new BankAccount();
myAccount.deposit(1000);
myAccount.withdraw(500);
myAccount.deposit(1200);
myAccount.withdraw(600);
myAccount.deposit(300);
