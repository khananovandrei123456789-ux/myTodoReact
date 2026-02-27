import styles  from './Button.module.scss'



export default function Button(props){

    const {
        children,
        className='button',
        type='button',
        onClick,
        isDisabled,
    }=props
    return(
        <button 
            className={`${styles.button} ${className}`}
            type={type}
            onClick={onClick}
            disabled={isDisabled}>
            {children}
        </button>
    )
}