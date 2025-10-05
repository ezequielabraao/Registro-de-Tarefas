import { useState } from 'react';
import './styles.scss';
import { PlusCircle } from '@phosphor-icons/react';

export function RegisterTask(props) {
const [textTask, setTextTask] = useState('')

function handleCreateTask(){
    props.createTask(textTask);
    setTextTask('')
}
    
    return (
        <div className="contaner_new_task">
            <input 
                type="text" 
                placeholder="Adicionar uma Nova Tarefa"
                onChange={(event) => setTextTask(event.target.value)}
                value={textTask}
            />
            <button
            onClick={handleCreateTask}
            >
                Criar
                <PlusCircle size={32} />
            </button>
        </div>
    );
}
