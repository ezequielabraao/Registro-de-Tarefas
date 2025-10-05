import './styles.scss';
import  CheckIcon  from '../../assets/check.svg';
import TrashIconSvg from '../../assets/trash.svg';
import { Trash } from '@phosphor-icons/react'
export function Task(props){
        function handleCheckTask(){
            props.checkedTask(props.idTask)
        }

         function HandleDeleteTask(){
            props.deleteTask(props.idTask)
        }
    return(
        <div className={`task ${props.checked ? 'taskChecked' :'taskUnchecked'}`}>
        
            <button className='checkbox'
                onClick={handleCheckTask}
            >
                <div className={props.checked ? 'radioChecked': 'radioUnchecked'}>
                    { props.checked &&  <img src={CheckIcon} alt="Ícone de concluido " /> }
                </div>
            </button>
            <p className={props.checked ? 'textChecked': 'textUnchecked'} > {props.title}</p>
            <button className='deleteButton'
                onClick={HandleDeleteTask}
            >  
                <Trash size={20} color="#808080" weight="bold" />
            </button>
        </div>
    )
}


