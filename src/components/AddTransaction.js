import { useContext, useState } from "react";
import { GlobalContext } from "../context/GlobalState";

const AddTransaction = () => {
  const { addTransaction } = useContext(GlobalContext);
    const [text, setText] = useState("");
    const [amount, setAmount] = useState("");
    const [transactionType, setTransactionType] = useState("+");

    // handle select change for transaction type
    const handleChange = (e) => {
      setTransactionType(e.target.value);
    }

    // on form submit
    const onSubmit =(e) =>{
      e.preventDefault();

      const newTransaction = {
        id: Math.floor(Math.random() * 100000000),
        text,
        amount: transactionType === "+" ? +amount : -amount,
      }

      addTransaction(newTransaction);
      setText("");
      setAmount("");
      setTransactionType("+");
    }

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Transaction Description</label>
          <input type="text" value={text} onChange={(e)=> setText(e.target.value)} placeholder="Enter description..." />
        </div>
        <div className="form-control">
          <label htmlFor="amount">
            Amount <br />
            {/* (negative - expense, positive - income) */}
          </label>
          <div className="transaction-inputs">
            <select 
              className="select-container"
              value={transactionType}
              onChange={handleChange}
            >
              <option value="+">Income</option>
              <option value="-">Expense</option>
            </select>
            <input type="number" value={amount} onChange={(e)=> setAmount(e.target.value)}  placeholder="Enter amount..." />
          </div>
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </>
  );
};

export default AddTransaction;
