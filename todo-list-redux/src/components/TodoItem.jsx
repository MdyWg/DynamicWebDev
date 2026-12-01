import {useState} from 'react'
import {useDispatch} from 'react-redux'
import TodoEdit from './TodoEdit'
import {deleteTodo, updateTodo, patchTodo} from '../api'
import {todoRemoved, todoUpdated, todoToggled} from '../features/todoSlice'

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  // STILL local state, and still correct. Context is for things other
  // components need. Nobody else cares whether this row is being edited.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = async () => {
    await deleteTodo(todo.id)
    dispatch(todoRemoved(todo.id))
  }

  const handleToggle = async () => {
    const updated = await patchTodo(todo.id, {done: !todo.done})
    dispatch(todoToggled({id: updated.id, done: updated.done}))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = async (id, newTitle) => {
    const updated = await updateTodo({...todo, title: newTitle})
    dispatch(todoUpdated(updated))

    setShowEdit(false)
  }

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <span className={todo.done ? 'text-gray-400' : ''}>
        <input type="checkbox" checked={!!todo.done} onChange={handleToggle} />{' '}
        {todo.title}
      </span>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
