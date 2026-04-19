import { useState } from "react";
import Button from "./ui/Button";
import styles from "./PeopleList.module.css";

function PeopleList({ items, onRemove }) {
    // Храним id пользователя которого собираемся удалить
    const [personToDelete, setPersonToDelete] = useState(null);

    // Подтверждение удаления
    function handleDelete() {
        onRemove(personToDelete); // вызываем родительскиц обработчик
        setPersonToDelete(null);  // закрываем модалку
    }

    // Если список пустой или не передан ничего не рендерим
    if (!items?.length) return null;

    return (
        <div className={styles.wrapper}>
            <ul className={styles.list}>
                {items.map((person) => (
                    <li key={person.id} className={styles.row}>
            <span>
              {person.name}, {person.age} лет
            </span>

                        {/* При клике открываем модалку сохраняя id */}
                        <Button onClick={() => setPersonToDelete(person.id)}>
                            Удалить
                        </Button>
                    </li>
                ))}
            </ul>

            {/* Модалка отображается только если есть выбранный пользователь */}
            {personToDelete !== null && (
                <div
                    className={styles.overlay}
                    onClick={() => setPersonToDelete(null)} // клик вне окна закрывает
                >
                    <div
                        className={styles.dialog}
                        onClick={(e) => e.stopPropagation()} // предотвращаем закрытие при клике внутри
                    >
                        <h3 className={styles.dialogTitle}>Подтверждение</h3>

                        <p className={styles.dialogText}>
                            Вы точно хотите удалить этого пользователя?
                        </p>

                        <div className={styles.dialogActions}>
                            {/* Подтверждение удаления */}
                            <Button onClick={handleDelete}>Да</Button>

                            {/* Отмена */}
                            <Button onClick={() => setPersonToDelete(null)}>
                                Отмена
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PeopleList;