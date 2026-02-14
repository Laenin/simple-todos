// Write your code here
import './index.css'

const TodoItem = prop => {
  const {todoDetails, deleteTodo} = prop
  const {id, title} = todoDetails

  const onDeleteTodo = () => {
    deleteTodo(id)
  }

  return (
    <li className="list-container">
      <p className="title">{title}</p>
      <button type="button" className="button" onClick={onDeleteTodo}>
        DELETE
      </button>
    </li>
  )
}

export default TodoItem
