import { useState, useEffect } from 'react';
import axios from 'axios';

import './style.scss'
import { TaskItem } from '../TaskItem';
import { Input } from '../Input';
import { Button } from '../Button';
import { FaPlus } from 'react-icons/fa';

export function Task() {
    const API_URL = process.env.REACT_APP_API_URL;
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState('');

    
    const fetchTasks = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/tasks`);
        setTasks(response.data);
      } catch (error) {
  
      }
    }

    const addTask = async (e) => {
      e.preventDefault();
      if (!task.trim()) {
        alert('Você precisa digitar a tarefa que deseja adicionar!');
        return;
      }

      await axios.post(`${API_URL}/api/tasks`, {
          description: task
        }
      );

      setTask('')
    }

    const updateTask = async (task) => {
      await axios.put(`${API_URL}/api/tasks/${task._id}`, {
        description: task.description,
        isCompleted: !task.isCompleted
      })
    }

    const deleteTask = async (task) => {
      await axios.delete(`${API_URL}/api/tasks/${task._id}`);
    }
  
    useEffect(() => {
      fetchTasks()
    }, [tasks]);
    return (
        <div className="task-container">
            <h3>Minhas Tarefas</h3>
            <div className="task-add">
              <Input onChange={(e) => setTask(e.target.value)} value={task} placeholder="Adicionar tarefa"/>
              <Button icon={<FaPlus color='#FFF'/>} onClick={addTask}/>
            </div>
            <div className="last-tasks">
              <h3>Últimas Tarefas</h3>
              { tasks.filter(task => task.isCompleted === false).map(task => (
                <TaskItem task={task} key={task._id} onChange={() => updateTask(task)} onClick={() => deleteTask(task)}/>
              ))}  
            </div>

            <div className="completed-tasks">
              <h3>Tarefas Concluídas</h3>
              { tasks.filter(task => task.isCompleted === true).map(task => (
                <TaskItem task={task} key={task._id} onChange={() => updateTask(task)} onClick={() => deleteTask(task)}/>
              ))}  
            </div>
        </div>
    )
}
