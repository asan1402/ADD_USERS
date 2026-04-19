import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Получаем корневой DOM-элемент, в который будет монтироваться React приложение
const root = ReactDOM.createRoot(document.getElementById('root'));

// Рендерим приложение
root.render(
    <React.StrictMode>
        {/* StrictMode включает дополнительные проверки и предупреждения в режиме разработки */}
        <App />
    </React.StrictMode>
);
