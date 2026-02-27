import styles  from './Field.module.scss'


export default function Field(props){

    const {
        id,
        label,
        type='text',
        className='',
        onInput,
        value,
        ref,
        error,
    }=props

    return(

        <div className={`${styles.field} ${className}`}>
            <label
                className={styles.label}
                htmlFor={id}
            >
                {label}
            </label>
            <input
                className={`${styles.input} ${error ? styles.isInvalid : ""}`}
                id={id}
                placeholder=" "
                autoComplete="off"
                type={type}
                onInput={onInput}
                value={value}
                ref={ref}
            />
            {error && (
                <span className={styles.error} title={error}>{error}</span>
            )}
            </div>
    )
}