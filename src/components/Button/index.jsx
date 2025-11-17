import './style.scss';

export function Button(props) {
    return (
        <button className={props.transparent ? 'btn-transparent' : 'btn'} onClick={props.onClick}>
            { props.icon && (
                props.icon
            )}
            { props.title && props.title }
        </button>
    )
}