import {useEffect, useState} from 'react'
import TransactionCard from '../TransactionCard/TransactionCard';
import styles from './TransactionList.module.css'
import ExpenseForm from '../Forms/ExpenseForm';
import ModalWrapper from '../Modal/Modal'
import Pagination from '../Pagination/Pagination';

const max=3;
const TransactionList = ({title,list,setList,balance,setBalance}) => {
    const [editId,setId]=useState(0);
    const [isOpen,setIsopen]=useState(false);
    const [currTransaction,setCurr]=useState([]);
    const [currPage,setcurrPage]=useState(1);
    const [totalPages,setTotalPages]=useState(0);

    const handleDelete=(id)=>{
        const item=list.find((item)=>item.id===id);
        console.log(item);
        const price=Number(item.price);
        setBalance((prev)=>prev+price);
        setList((prev)=>prev.filter((item)=>item.id!=id));
    }
    const handleEdit=(id)=>{
        setId(id);
        setIsopen(true);
    }
useEffect(() => {
  const startIdx = (currPage - 1) * max;
  const endIdx = Math.min(currPage * max, list.length);
  setCurr(list.slice(startIdx, endIdx));
  setTotalPages(Math.ceil(list.length / max));
}, [currPage, list]);

    useEffect(()=>{
        if(totalPages<currPage && currPage>1){
            setcurrPage((prev)=>prev-1);
        }
    },[totalPages]);
  return (
    <div className={styles.container}>
        <h2><i>{title}</i></h2>
        {list.length >0 ?(
            <div className={styles.list}>
                <div>
                    {currTransaction.map((item)=>(
                        <TransactionCard
                        item={item}
                        key={item.id}
                        handleEdit={()=>handleEdit(item.id)}
                        handleDelete={()=>handleDelete(item.id)} 
                        />
                    ))}
                </div>
                {totalPages>1 && (
                    <Pagination update={setcurrPage} currPage={currPage} total={totalPages} />
                )}
            </div>
        ):(<div className={styles.containerNoTransaction}>
            <p>No transactions!</p>
        </div>)}
        <ModalWrapper isOpen={isOpen} setIsopen={setIsopen} >
            <ExpenseForm
            setIsOpen={setIsopen}
            list={list}
            setList={setList}
            editId={editId}
            setBalance={setBalance}
            balance={balance}
            />
        </ModalWrapper>
    </div>
  )
}

export default TransactionList