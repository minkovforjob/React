import TodoProvider from './components/todoProvider';
import './App.css'
import TodoForm from './components/todoForm';
import TodoList from './components/todoList';

function App() {
  return (
    <div className="mainCont">
      {/** провайдер, чтобы этим эл-ам бул доступен контекст*/}
      <TodoProvider>
        <h1>My Todo List</h1>
        <TodoForm />
        <TodoList />
      </TodoProvider>
    </div>
  );
}

export default App
