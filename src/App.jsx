import React from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import Balance from "./components/Balance";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Filter from "./components/Filter";
import "./App.css";

function App() {
  return (
    <ExpenseProvider>
      <div className="App">
        <h1>Expense Tracker</h1>
        <Balance />
        <AddTransaction />
        <Filter />
        <TransactionList />
      </div>
    </ExpenseProvider>
  );
}

export default App;
