import rocket from '../../assets/rocket.svg';
import'./styles.scss'
export function Header(){
    return(
         <header className='header'>
        <img src={rocket} alt="Icone de foguete" />
        <div>
          <span>to</span>
          <span>do</span>
        </div>
      </header>
    )
}