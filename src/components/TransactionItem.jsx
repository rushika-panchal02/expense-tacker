import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const TransactionItem = ({ transaction }) => {
  const { deleteTransaction } = useContext(ExpenseContext);

  return (
    <li style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #ddd" }}>
      <span>
        {transaction.description}: ${transaction.amount.toFixed(2)}
      </span>
      <button
        onClick={() => deleteTransaction(transaction.id)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          cursor: "pointer",
          padding: "2px 8px",
          borderRadius: "4px",
        }}
        aria-label={`Delete ${transaction.description}`}
      >
        X
      </button>
    </li>
  );
};

export default TransactionItem;
