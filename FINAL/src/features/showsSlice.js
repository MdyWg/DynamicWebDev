import {createSlice, createAsyncThunk, createSelector} from '@reduxjs/toolkit'
import * as api from '../api'
import isCompleted from '../util/is-completed'
import isDropped from '../util/is-dropped'

export const fetchShows = createAsyncThunk(
  'shows/fetchShows',
  async (_, {rejectWithValue}) => {
    try {
      return await api.fetchShows()
    } catch (err) {
      console.error(err)
      return rejectWithValue('Could not reach the server. Is `npm run server` running?')
    }
  }
)

export const addShow = createAsyncThunk(
  'shows/addShow',
  async (show, {rejectWithValue}) => {
    try {
      return await api.createShow(show.title, show.episode, show.totalEpisodes)
    } catch (err) {
      console.error(err)
      return rejectWithValue(`Could not add "${show.title}". Try again.`)
    }
  }
)

export const removeShow = createAsyncThunk(
  'shows/removeShow',
  async (show, {rejectWithValue}) => {
    try {
      await api.deleteShow(show.id)
      return show.id
    } catch (err) {
      console.error(err)
      return rejectWithValue(`Could not delete "${show.title}". Try again.`)
    }
  }
)

export const editShow = createAsyncThunk(
  'shows/editShow',
  async (show, {rejectWithValue}) => {
    try {
      return await api.updateShow(show)
    } catch (err) {
      console.error(err)
      return rejectWithValue(`Could not save changes to "${show.title}". Try again.`)
    }
  }
)

const showsSlice = createSlice({
  name: 'shows',

  initialState: {
    items: [],
    isLoading: true,
    error: null,
    saveError: null,
  },

  reducers: {
    saveErrorDismissed(state) {
      state.saveError = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchShows.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchShows.fulfilled, (state, action) => {
        state.items = action.payload
        state.isLoading = false
      })
      .addCase(fetchShows.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

      .addCase(addShow.pending, (state) => {
        state.saveError = null
      })
      .addCase(addShow.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(addShow.rejected, (state, action) => {
        state.saveError = action.payload
      })

      .addCase(removeShow.pending, (state) => {
        state.saveError = null
      })
      .addCase(removeShow.fulfilled, (state, action) => {
        const id = action.payload
        state.items = state.items.filter((show) => show.id !== id)
      })
      .addCase(removeShow.rejected, (state, action) => {
        state.saveError = action.payload
      })

      .addCase(editShow.pending, (state) => {
        state.saveError = null
      })
      .addCase(editShow.fulfilled, (state, action) => {
        const updated = action.payload
        const show = state.items.find((item) => item.id === updated.id)

        if (show) {
          show.title = updated.title
          show.episode = updated.episode
          show.totalEpisodes = updated.totalEpisodes
          show.dropped = updated.dropped
        }
      })
      .addCase(editShow.rejected, (state, action) => {
        state.saveError = action.payload
      })
  },
})

export const {saveErrorDismissed} = showsSlice.actions

export const selectShows = (state) => state.shows.items
export const selectIsLoading = (state) => state.shows.isLoading
export const selectError = (state) => state.shows.error
export const selectSaveError = (state) => state.shows.saveError
export const selectRemainingCount = (state) =>
  state.shows.items.filter((show) => !isCompleted(show) && !isDropped(show)).length

export const selectFilteredShows = createSelector(
  [(state) => state.shows.items, (state, filter) => filter],
  (items, filter) =>
    items.filter((show) => {
      if (filter === 'Watching') {
        return !isCompleted(show) && !isDropped(show)
      }
      if (filter === 'Completed') {
        return isCompleted(show)
      }
      if (filter === 'Dropped') {
        return isDropped(show)
      }
      return true
    })
)

export default showsSlice.reducer
