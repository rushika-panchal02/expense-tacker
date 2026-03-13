import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const Balance = () => {
  const { transactions } = useContext(ExpenseContext);

  const total = transactions.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div>
      <h2>Your Balance</h2>
      <h3>${total.toFixed(2)}</h3>
    </div>
  );
};

export default Balance;
