import React, { useState } from 'react';

export default function LoginForm() {
    const [credentials, setCredentials] = useState({
        login: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials({
            ...credentials,
            [name]: value
        });
    };

/*    const handleSubmit = () => {

    } */

    return(
        <div className='login__form'>
            <div className='login__header'><h2 className='login__header-text'>Авторизация</h2></div>
            <label className='form-group'>
                <span className='label__text'>E-mail</span>
                <input
                    className='login__input'
                    type="email"
                    name="login"
                    value={credentials.email}
                    onChange={handleChange}
                />
            </label>
            <label className='form-group'>
                <span className='label__text'>Пароль</span>
                <input
                    className='login__input'
                    type="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                />
            </label>
            <button className='login__button button' type='submit'>Авторизоваться</button>
        </div>
    );
}