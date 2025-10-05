import { Task } from '../Task';
import './styles.scss';
import {ClipboardText } from '@phosphor-icons/react';
export function ContainerTasks(props) {
  const createdTasksLength = props.tasks.length
  const tasksCompleted = props.tasks.reduce((acc,task)=> {
    if(task.checked){
      return acc+ 1 
    }
    return acc;
  },0)

    return (
        <div className="container-tasks">
            {/* Informações das tarefas */}
            <div className="tasks-info">
              <div className='task-created'>
                <strong>Tarefas criadas</strong>
                <span>{createdTasksLength}</span>
              </div>
              <div className='task-done'>
                <strong>Concluídas</strong>
                <span> {tasksCompleted} de {createdTasksLength}</span>
              </div>
            </div>
            {/* Tarefas */}
           {createdTasksLength ? props.tasks.map(task => (
              <Task 
              key={task.id}
              idTask={task.id}
              title={task.titleTask}
              checked={task.checked}
              checkedTask={props.checkedTask}
              deleteTask={props.deleteTask}
                />
            )):(
              <div className='containerEmptyTasks'>
                  <ClipboardText size={56} color="#808080" weight="regular" />
                  <strong> Você ainda não tem tarefas cadastradas </strong>
                  <p>crie tarefas e organize seus itens a fazer</p>
              </div>
            )
          
          }
             
        </div>
    );
}


