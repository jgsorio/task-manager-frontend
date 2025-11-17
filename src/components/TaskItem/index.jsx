import { FaTrashAlt } from 'react-icons/fa';
import { Button } from '../Button';
import './style.scss';

export function TaskItem({ task, onChange, onClick }) {
    return (
        <div className="task">
            <div className={task.isCompleted ? 'task-info-completed' : 'task-info'}>
                <input type="checkbox" defaultChecked={task.isCompleted} onChange={onChange}/> <span>{task.description}</span>
            </div>
            <div className="task-action">
                <Button icon={<FaTrashAlt color='#ce4242ff' size={'17px'}/>} transparent onClick={onClick}/>
            </div>
        </div>
    )
}
