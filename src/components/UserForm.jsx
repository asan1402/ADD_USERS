import { useState } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import styles from "./UserForm.module.css";

function UserForm({ onAdd }) {
  // Состояния для контролируемых инпутов
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  function submitHandler(e) {
    e.preventDefault(); // предотвращаем перезагрузку страницы

    // Проверка на пустые значения
    if (name.trim() === "" || age.trim() === "") return;

    // Передаём данные в родительский компонент
    onAdd({
      id: Date.now(),        // простой способ сгенерировать id
      name: name.trim(),     // убираем лишние пробелы
      age: Number(age),      // приводим возраст к числу
    });

    // Сброс формы
    setName("");
    setAge("");
  }

  return (
      <Card>
        <form className={styles.form} onSubmit={submitHandler}>
          <div className={styles.field}>
            <label htmlFor="inp-name">Имя</label>

            {/* input для имени */}
            <input
                id="inp-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Введите имя"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="inp-age">Возраст</label>

            {/* input для возраста */}
            <input
                id="inp-age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Введите возраст"
            />
          </div>

          {/* Кнопка отправки формы */}
          <Button type="submit">Добавить</Button>
        </form>
      </Card>
  );
}

export default UserForm;