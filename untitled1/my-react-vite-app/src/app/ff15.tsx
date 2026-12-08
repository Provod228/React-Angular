// interface User {
//     name: string;
//     email: string;
//     age: number;
//     id: number
// }
//
//
//
// function UserCard( {name, email, age, id}: User, onEdit: any, onDelete: any, isSelected: any ) {
//     return (
//         <div className={isSelected ? 'card card--selected' : 'card'}>
//             <h3>{name}</h3>
//             <p>{email}</p>
//             <p>Возраст: {age}</p>
//             <button onClick={() => onEdit(id)}>Редактировать</button>
//             <button onClick={() => onDelete(id)}>Удалить</button>
//         </div>
//     );
// }
//
// UserCard({name: "ASDADS", email: 'ASDADAD', age: 123, id: 3}, 'ASD', 'ASD', 'ASDASD')
//
// function Avatar( name: string, size: number, color: string ) {
//     const firstLetter = name[0].toUpperCase();
//     return (
//         <div
//             style={{
//                 width: size,
//                 height: size,
//                 background: color,
//                 borderRadius: '50%',
//             }}
//         >
//             {firstLetter}
//         </div>
//     );
// }
//
// Avatar("gg", 50, "yellow")


// Задание 2

import { useState, useRef } from 'react';



function LoginForm( onLogin: React.ChangeEvent<> ) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const emailRef = useRef(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus('loading');
        setError(null);

        try {
            await onLogin({ email, password });
            setStatus('success');
        } catch (err) {
            setError(err.message);
            setStatus('error');
        }
    }

    function handleEmailChange(e) {
        setEmail(e.target.value);
    }

    function handleKeyDown(e) {
        if (e.key === 'Escape') {
            setEmail('');
            setPassword('');
            emailRef.current?.focus();
        }
    }

    return (
        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
            <input ref={emailRef} type="email" value={email} onChange={handleEmailChange} />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Вход...' : 'Войти'}
            </button>
        </form>
    );
}