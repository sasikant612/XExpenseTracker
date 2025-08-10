import { useEffect, useState } from "react";
import Card from "../Card/Card";
import styles from "./Expense.module.css";
import PieChartComp from "../Charts/PieChart";
import ModalWrapper from "../Modal/Modal";
import BalanceForm from "../Forms/BalanceForm";
import ExpenseForm from "../Forms/ExpenseForm";
import TransactionList from "../TransactionList/TransactionList";
import BarChartComp from "../Charts/BarChart";

const Expense = () => {
  const [balance, setBalance] = useState(0);
  const [expense, setExpense] = useState(0);
  const [list, setList] = useState([]);
  const [isMounted, setIsmounted] = useState(false);
  const [openBalance, setOpenBalance] = useState(false);
  const [openExpense, setOpenExpense] = useState(false);

  const [categorySpend, setCategorySpend] = useState({
    food: 0,
    entertainment: 0,
    travel: 0,
  });
  const [categoryCount, setCategoryCount] = useState({
    food: 0,
    entertainment: 0,
    travel: 0,
  });

  useEffect(() => {
    const localBalance = localStorage.getItem("balance");

    if (localBalance) {
      setBalance(Number(localBalance));
    } else {
      setBalance(5000);
      localStorage.setItem("balance", 5000);
    }

    const expenses = localStorage.getItem("expenses");
    setList(expenses ? JSON.parse(expenses) : []);
    setIsmounted(true);
  }, []);

  useEffect(() => {
    if (list.length > 0 || isMounted) {
      localStorage.setItem("expenses", JSON.stringify(list));
    }
    if (list.length > 0) {
      setExpense(
        list.reduce((accumulator, curr) => accumulator + Number(curr.price), 0)
      );
    } else {
      setExpense(0);
    }

    let foodSpend = 0,
      foodCount = 0,
      travelSpend = 0,
      travelCount = 0,
      enterSpend = 0,
      enterCount = 0;

    list.forEach((item) => {
      if (item.category === "food") {
        foodSpend += Number(item.price);
        foodCount++;
      } else if (item.category === "travel") {
        travelSpend += Number(item.price);
        travelCount++;
      } else {
        enterSpend += Number(item.price);
        enterCount++;
      }
    });

    setCategorySpend({
      food: foodSpend,
      travel: travelSpend,
      entertainment: enterSpend,
    });
    setCategoryCount({
      food: foodCount,
      travel: travelCount,
      entertainment: enterCount,
    });
  }, [list]);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("balance", balance);
    }
  }, [balance]);

  const handleOpenExpense = () => {
    setOpenExpense(true);
  };
  const handleOpenbalance = () => {
    setOpenBalance(true);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Expense Tracker</h1>
      <div className={styles.expenseContainer}>
        <Card
          color={"#9DFF5B"}
          buttonStyle={"linear-gradient(90deg, #B5DC52, #89E148)"}
          money={balance}
          buttonTitle={"+ Add Income"}
          description={"Wallet Balance"}
          handler={handleOpenbalance}
        />
        <Card
          money={expense}
          description="Expenses"
          buttonTitle="+ Add Expense"
          color={"#F4BB4A"}
          buttonStyle={"linear-gradient(90deg, #FF9595, #FF4747, #FF3838)"}
          handler={handleOpenExpense}
        />
        <PieChartComp
          data={[
            { name: "Food", value: categorySpend.food },
            { name: "Entertainment", value: categorySpend.entertainment },
            { name: "Travel", value: categorySpend.travel },
          ]}
        />
      </div>

      <div className={styles.transactionConatiner}>
        <TransactionList
          title={"Recent Transactions"}
          list={list}
          setList={setList}
          setBalance={setBalance}
          balance={balance}
        />
        <BarChartComp
          data={[
            { name: "Food", value: categoryCount.food },
            { name: "Entertainment", value: categoryCount.entertainment },
            { name: "Travel", value: categoryCount.travel },
          ]}
        />
      </div>
      <ModalWrapper isOpen={openBalance} setIsOpen={setOpenBalance}>
        <BalanceForm setIsOpen={setOpenBalance} setBalance={setBalance} />
      </ModalWrapper>
      <ModalWrapper isOpen={openExpense} setIsOpen={setOpenExpense}>
        <ExpenseForm
          setIsOpen={setOpenExpense}
          list={list}
          setList={setList}
          setBalance={setBalance}
          balance={balance}
        />
      </ModalWrapper>
    </div>
  );
};

export default Expense;
