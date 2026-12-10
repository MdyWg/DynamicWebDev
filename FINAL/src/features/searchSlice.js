import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import * as api from '../api'
import {addShow} from './showsSlice'

export const searchTvShows = createAsyncThunk(
  'search/searchTvShows',
  async (query, {rejectWithValue}) => {
    try {
      const results = await api.searchTvShows(query)

      return {
        query,
        shows: results.slice(0, 5).map((result) => result.show),
      }
    } catch (err) {
      console.error(err)
      return rejectWithValue('Could not reach TVmaze. Check your connection and try again.')
    }
  }
)

export const fetchSeasons = createAsyncThunk(
  'search/fetchSeasons',
  async (show, {rejectWithValue}) => {
    try {
      const seasons = await api.fetchSeasons(show.id)

      return {
        show,
        seasons,
      }
    } catch (err) {
      console.error(err)
      return rejectWithValue(`Could not load the seasons for "${show.name}". Try again.`)
    }
  }
)

const initialState = {
  lastQuery: '',
  results: [],
  selectedShow: null,
  seasons: [],
  isSearching: false,
  isLoadingSeasons: false,
  error: null,
}

const searchSlice = createSlice({
  name: 'search',

  initialState,

  reducers: {
    searchCleared() {
      return initialState
    },

    showDeselected(state) {
      state.selectedShow = null
      state.seasons = []
      state.error = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(searchTvShows.pending, (state) => {
        state.selectedShow = null
        state.seasons = []
        state.isSearching = true
        state.error = null
      })
      .addCase(searchTvShows.fulfilled, (state, action) => {
        state.lastQuery = action.payload.query
        state.results = action.payload.shows
        state.isSearching = false
      })
      .addCase(searchTvShows.rejected, (state, action) => {
        state.results = []
        state.isSearching = false
        state.error = action.payload
      })

      .addCase(fetchSeasons.pending, (state) => {
        state.isLoadingSeasons = true
        state.error = null
      })
      .addCase(fetchSeasons.fulfilled, (state, action) => {
        state.selectedShow = action.payload.show
        state.seasons = action.payload.seasons
        state.isLoadingSeasons = false
      })
      .addCase(fetchSeasons.rejected, (state, action) => {
        state.isLoadingSeasons = false
        state.error = action.payload
      })

      .addCase(addShow.fulfilled, () => {
        return initialState
      })
  },
})

export const {searchCleared, showDeselected} = searchSlice.actions

export const selectLastQuery = (state) => state.search.lastQuery
export const selectResults = (state) => state.search.results
export const selectSelectedShow = (state) => state.search.selectedShow
export const selectSeasons = (state) => state.search.seasons
export const selectIsSearching = (state) => state.search.isSearching
export const selectIsLoadingSeasons = (state) => state.search.isLoadingSeasons
export const selectSearchError = (state) => state.search.error

export default searchSlice.reducer
