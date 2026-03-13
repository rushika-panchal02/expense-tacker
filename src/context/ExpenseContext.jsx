import React, { createContext, useReducer, useEffect } from "react";

const initialState = {
  transactions: JSON.parse(localStorage.getItem("transactions")) || [],
  filter: "",
};

const ACTIONS = {
  ADD_TRANSACTION: "ADD_TRANSACTION",
  DELETE_TRANSACTION: "DELETE_TRANSACTION",
  SET_FILTER: "SET_FILTER",
};

function expenseReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(
          (t) => t.id !== action.payload
        ),
      };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

export const ExpenseContext = createContext(initialState);

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  useEffect(() => {
    // Save transactions to localStorage on any transaction state change
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  function addTransaction(transaction) {
    dispatch({ type: ACTIONS.ADD_TRANSACTION, payload: transaction });
  }

  function deleteTransaction(id) {
    dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
  }

  function setFilter(filterText) {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filterText });
  }

  return (
    <ExpenseContext.Provider
      value={{
        transactions: state.transactions,
        filter: state.filter,
        addTransaction,
        deleteTransaction,
        setFilter,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
