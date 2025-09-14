import '../App.css';
import LoginForm from './login/LoginForm';


const  adminForm = () => {
    return (
        <form className="adminForm">
            <header className="header">
                <h1 className="header__text">Идем<span className="header__text-letter">в</span>кино</h1>
                <p className="header__subtitle">Администраторррская</p>
            </header>
            <main className='admin-main'>
                <LoginForm />
            </main>
        </form>
    )
}

export default adminForm;