import {useEffect, useState} from 'react'
import { useSnackbar } from 'notistack'
import styles from './ExpenseForm.module.css'

const ExpenseForm = ({setIsOpen,list,setList,editId,setBalance,balance}) => {
    const [formData,setFormData]=useState({
        title:"",
        category:"",
        price:"",
        date:"",
    })
    const handleChange=(e)=>{
        setFormData((prev)=>({...prev,[e.target.name]:e.target.value}));
    }
    const {enqueueSnackbar} = useSnackbar();
    const handleAdd=(e)=>{
        e.preventDefault();
        if(balance<Number(formData.price)){
            enqueueSnackbar("Price should be less than the wallet balance",{variant:"warning"});
            setIsOpen(false);
            return;
        }
        setBalance((prev)=>prev-Number(formData.price));
        const lastId=list.length>0?list[0].id:0;
        setList((prev)=>[{...formData,id:lastId+1},...prev]);

        setFormData({
          title:"",
          price:"",
          category:"",
          date:""  
        })
        setIsOpen(false);
    }
    const handleEdit=(e)=>{
        e.preventDefault();
        const updateList=list.map((item)=>{
            if(item.id==editId){
                const diff=item.price-Number(formData.price);
                if(diff<0 && Math.abs(diff)>balance){
                    enqueueSnackbar("Price should not exceed the wallet balance",{variant:"warning"});
                    setIsOpen(false);
                    return{...item};
                }
                setBalance((prev)=>prev+diff);
                return {...formData,id:editId}
            }else{
                return item;
            }
        });
        setList(updateList);
        setIsOpen(false);
    }
    useEffect(()=>{
        if(editId){
            const expenseData=list.find((item)=>item.id===editId);

            setFormData({
                title:expenseData.title,
                price:expenseData.price,
                category:expenseData.category,
                date:expenseData.date
            });
        }
    },[editId])
  return (
    <div className={styles.container}>
        <h3>{editId?"Edit Expense":"Add Expense"}</h3>
        <form className={styles.form} onSubmit={editId?handleEdit:handleAdd}>
            <input className={styles.input} type="text" name="title" placeholder='Title' value={formData.title} onChange={handleChange} required/>
            <input className={styles.input} type="number" name="price" placeholder='Price' value={formData.price} onChange={handleChange} required/>
            <select className={styles.category} name="category" value={formData.category} onChange={handleChange} required>
                <option value="" disabled>Select Category</option>
                <option value="food">Food</option>
                <option value="entertainment">Entertainment</option>
                <option value="travel">Travel</option>
            </select>
            <input className={styles.date} type="date" name='date' value={formData.date} onChange={handleChange} required />
            <button className={styles.addButton} type='submit'>
                {editId?"Edit Expense":"Add Expense"}
            </button>
            <button className={styles.close} onClick={()=>setIsOpen(false)}>Cancel</button>
        </form>
    </div>
  )
}

export default ExpenseForm