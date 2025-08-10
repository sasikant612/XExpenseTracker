import styles from './TranscationCard.module.css'
import { PiPizza } from "react-icons/pi";
import { CiRollingSuitcase } from "react-icons/ci";
import { LuGift } from "react-icons/lu";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdOutlineModeEdit } from "react-icons/md";

const TransactionCard = ({item,handleEdit,handleDelete}) => {
  return (
    <>
    <div className={styles.container}>
        <div className={styles.imageContainer}>
            {item.category==='food'?<PiPizza />:item.category==='travel'?<CiRollingSuitcase />:<LuGift />}
        </div>
        <div className={styles.entryContainer}>
        <div className={styles.titleContainer}>
        <p className={styles.title}>{item.title}</p>
        <p className={styles.date}>{item.date}</p>
        </div>

        <div className={styles.buttonContainer}>
            <p className={styles.price}>₹{item.price}</p>
            <button onClick={handleDelete} className={styles.delete}><IoIosCloseCircleOutline color='white'/></button>
            <button onClick={handleEdit} className={styles.edit}><MdOutlineModeEdit color='white'/></button>
        </div>
        </div>
    </div>
    <div className={styles.line}></div>
    </>
  )
}

export default TransactionCard