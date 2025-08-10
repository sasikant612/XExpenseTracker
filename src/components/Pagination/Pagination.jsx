import styles from './Pagination.module.css'
import { IoIosArrowRoundBack,IoIosArrowRoundForward } from "react-icons/io";

const Pagination = ({currPage,total,update}) => {
    const handleNext=()=>{
        if(total!=currPage){
            update((prev)=>prev+1);
        }
    }
    const handlePrev=()=>{
        if(currPage>1){
            update((prev)=>prev-1);
        }
    }
  return (
    <div className={styles.container}>
        <button onClick={handlePrev}><IoIosArrowRoundBack /></button>
        <div className={styles.pageNo}>
        <p>{currPage}</p>
        </div>
        <button onClick={handleNext}><IoIosArrowRoundForward /></button>
    </div>
  )
}

export default Pagination