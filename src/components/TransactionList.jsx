import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import TransactionItem from "./TransactionItem";

const TransactionList = () => {
  const { transactions, filter } = useContext(ExpenseContext);

  // Filter transactions by description (case-insensitive)
  const filteredTransactions = transactions.filter((t) =>
    t.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h3>Transaction History</h3>
      {filteredTransactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <ul>
          {filteredTransactions.map((t) => (
            <TransactionItem key={t.id} transaction={t} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
