import {useState} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import SearchResults from './SearchResults'
import SeasonList from './SeasonList'
import {
  searchTvShows,
  searchCleared,
  showDeselected,
  selectLastQuery,
  selectResults,
  selectSelectedShow,
  selectIsSearching,
  selectIsLoadingSeasons,
  selectSearchError,
} from '../features/searchSlice'

const ShowSearch = () => {
  const dispatch = useDispatch()
  const lastQuery = useSelector(selectLastQuery)
  const results = useSelector(selectResults)
  const selectedShow = useSelector(selectSelectedShow)
  const isSearching = useSelector(selectIsSearching)
  const isLoadingSeasons = useSelector(selectIsLoadingSeasons)
  const error = useSelector(selectSearchError)
  const [query, setQuery] = useState('')

  const handleChange = (event) => {
    setQuery(event.target.value)

    if (event.target.value === '') {
      dispatch(searchCleared())
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    dispatch(searchTvShows(query.trim()))
  }

  const showNoResults =
    !selectedShow && !isSearching && !error && lastQuery !== '' && results.length === 0

  return (
    <section className="mb-4 border border-neutral-800 bg-neutral-950 p-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="search"
          id="tvmaze-search"
          value={query}
          onChange={handleChange}
          placeholder="Search TVmaze for a show"
          className="min-w-0 flex-1 border border-neutral-700 bg-black px-3 py-2 text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
        />
        <button
          disabled={isSearching || !query.trim()}
          className="bg-white px-5 py-2 font-medium text-black hover:bg-neutral-200 disabled:opacity-50"
        >
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      {showNoResults && (
        <p className="mt-3 text-sm text-neutral-400">No shows on TVmaze match "{lastQuery}".</p>
      )}

      {!selectedShow && results.length > 0 && <SearchResults />}

      {isLoadingSeasons && <p className="mt-3 text-sm text-neutral-400">Loading seasons...</p>}

      {selectedShow && <SeasonList />}

      <div className="mt-3 flex items-center justify-between gap-4 text-xs text-neutral-500">
        <p>
          Show data from{' '}
          <a href="https://www.tvmaze.com" className="underline hover:text-white">
            TVmaze
          </a>
        </p>
        {selectedShow && (
          <button
            onClick={() => dispatch(showDeselected())}
            className="hover:text-white hover:underline"
          >
            back to results
          </button>
        )}
      </div>
    </section>
  )
}

export default ShowSearch
