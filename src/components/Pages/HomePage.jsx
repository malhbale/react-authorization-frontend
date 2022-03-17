import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../../redux/features/todos";
import styles from "./css/Pages.module.css";

const HomePage = () => {
  const dispatch = useDispatch();

  const loading = useSelector((state) => state.todos.loading);
  const todos = useSelector((state) => state.todos.items);
  const error = useSelector((state) => state.todos.error);

  const handleOut = () => {
    dispatch({type: 'exit'})
  }

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (loading) {
    return <div>loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className={styles.content}>
    <div className={styles.title}>
        <h1 className={styles.todo}>TODO</h1>
    </div>
    
    <div className={styles.tasks}>
      {todos.map((todo) => {
        return (
          <div className={styles.task}>
            <input type="checkbox" />
            <div>{todo.text}</div>
            <button>delete</button>
          </div>
        );
      })}
    </div>

    <button className={styles.exit} onClick={() => handleOut()}>Выйти</button>
    </div>

    
  );
};

export default HomePage;
