import './style.scss';

export function Input(props) {
    return (
        <input
            type={props.type ?? 'text'}
            placeholder={props.placeholder ?? ''}
            value={props.value ?? ''}
            onChange={props.onChange}
        />
    )
}
