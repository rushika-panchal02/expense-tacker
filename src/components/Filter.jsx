import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const Filter = () => {
  const { filter, setFilter } = useContext(ExpenseContext);

  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div style={{ margin: "15px 0" }}>
      <input
        type="text"
        placeholder="Filter by description..."
        value={filter}
        onChange={handleChange}
        style={{ padding: "8px", width: "100%" }}
      />
    </div>
  );
};

export default Filter;
