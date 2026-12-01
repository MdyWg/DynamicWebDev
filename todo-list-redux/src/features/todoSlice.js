/*
  If I were starting this app today I would use Redux, because I'm planning to
  add on to the show watchlist tracker from my midterm most likely, and I'd
  expect an app like that to keep growing. Redux makes sense once a lot of
  components need the same data, and the DevTools make it easier to see what
  changed and why. If the app stayed a single list with a few actions like this
  one, I'd use useState instead because Redux does take a lot of setup.

  await calls in App.jsx, TodoCreate.jsx and TodoItem.jsx: 5

  With npm run server stopped, I couldn't really click on delete. The todo
  stayed on the list and there was no message telling me it failed. When I
  refreshed, the page said it couldn't reach the server. I think clicking delete should show an error
  right away, so the user knows the todo wasn't actually deleted.
*/

import {createSlice} from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todos',

  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },

  reducers: {
    // the server answered, replace the list with what was sent back
    todosLoaded(state, action) {
      state.items = action.payload
      state.isLoading = false
      state.error = null
    },
    loadingFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },
    // the payload is the todo the SERVER sent back, with its ID already on it
    // We are not inventing IDs on this side
    todoAdded(state, action) {
      state.items.push(action.payload)
    },
    todoRemoved(state, action) {
      const id = action.payload
      state.items = state.items.filter((todo) => todo.id !== id)
    },
    todoUpdated(state, action) {
      const updated = action.payload
      const todo = state.items.find((item) => item.id === updated.id)

      if (todo) {
        //immer again, change the one we found and leave the rest alone
        todo.title = updated.title
      }
    },
    todoToggled(state, action) {
      const {id, done} = action.payload
      const todo = state.items.find((item) => item.id === id)

      if (todo) {
        todo.done = done
      }
    },
  },
})

// export all actions to store for export
export const {
  todosLoaded,
  loadingFailed,
  todoAdded,
  todoRemoved,
  todoUpdated,
  todoToggled,
} = todoSlice.actions

// define selectors here instead of obn the fly in the component
// NOTE that state is like store state once we are out of defining the slice
// write this the same way you would if is wad in a component file
export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectError = (state) => state.todos.error
export const selectTodosLeft = (state) =>
  state.todos.items.filter((todo) => !todo.done).length

export default todoSlice.reducer
