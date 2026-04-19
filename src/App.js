import { useState } from "react";
import UserForm from "./components/UserForm";
import PeopleList from "./components/PeopleList";

function App() {
    // список пользователей
    const [people, setPeople] = useState([]);

    // Добавление нового пользователя в список
    function handleAddPerson(person) {
        // Используем функциональный setState чтобы работать с актуальным состоянием
        setPeople(prev => [...prev, person]);
    }

    // Удаление пользователя по id
    function handleRemovePerson(id) {
        // Фильтруем список исключая пользователя с нужным id
        setPeople(prev => prev.filter(p => p.id !== id));
    }

    return (
        <div>
            {/* Заголовок приложения */}
            <h1 style={{ textAlign: "center", marginBottom: 24, color: "#222" }}>
                Управление пользователями
            </h1>

            {/* Форма добавления пользователя */}
            <UserForm onAdd={handleAddPerson} />

            {/* Список отображается только если есть данные */}
            {people.length > 0 && (
                <PeopleList items={people} onRemove={handleRemovePerson} />
            )}
        </div>
    );
}

export default App;