import styles from './Card.module.css'

const Card = ({  money,
  description,
  buttonTitle,
  color,
  buttonStyle,
  handler
}) => {
  return (
         <div className={styles.expense}>
        <div className={styles.textWrapper}>
          <h2 className={styles.label}>
            {description}: <span style={{ color }}>₹{money}</span>
          </h2>
          <button type='button' onClick={handler}
            style={{ background: buttonStyle }}
            className={styles.actionBtn}
          >
            {buttonTitle}
          </button>
        </div>
      </div>
  )
}

export default Card