import { useState } from "react";
import styles from "./BalanceForm.module.css";
import { useSnackbar } from "notistack";

const BalanceForm = ({ setIsOpen, setBalance }) => {
  const [income, setIncome] = useState("");
  const {enqueueSnackbar} = useSnackbar();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Number(income) < 0) {
      enqueueSnackbar("Income should be greater that zero", {
        variant: "warning",
      });
      setIsOpen(false);
      return;
    }
    setBalance((prev) => prev + Number(income));
    setIsOpen(false);
  };
  return (
    <div className={styles.formContainer}>
        <h3 className={styles.title}>Add Balance</h3>
      <form onSubmit={handleSubmit}>
        <input className={styles.income}
          type="number"
          placeholder="Income Amount"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          required
        />
        <button className={styles.balanceBtn} type="submit">Add Balance</button>
        <button className={styles.cancelBtn} onClick={()=>setIsOpen(false)}>Cancel</button>
      </form>
    </div>
  );
};

export default BalanceForm;
