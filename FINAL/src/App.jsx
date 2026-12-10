import {useState, useEffect} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import ShowSearch from './components/ShowSearch'
import ShowCreate from './components/ShowCreate'
import ShowList from './components/ShowList'
import {
  fetchShows,
  saveErrorDismissed,
  selectShows,
  selectIsLoading,
  selectError,
  selectSaveError,
  selectRemainingCount,
  selectFilteredShows,
} from './features/showsSlice'

const App = () => {
  const dispatch = useDispatch()
  const shows = useSelector(selectShows)
  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)
  const saveError = useSelector(selectSaveError)
  const remaining = useSelector(selectRemainingCount)
  const [filter, setFilter] = useState('All')
  const filteredShows = useSelector((state) => selectFilteredShows(state, filter))

  useEffect(() => {
    dispatch(fetchShows())
  }, [dispatch])

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-xl mx-auto px-4 py-8 sm:px-8 sm:py-12 md:max-w-3xl">
        <header className="mb-8">
          <h1 className="font-display text-4xl text-white sm:text-5xl">Show Watchlist</h1>
        </header>

        <ShowSearch />
        <ShowCreate />

        {saveError && (
          <div className="mb-6 flex items-start justify-between gap-4 border border-white p-4 text-white">
            <p>{saveError}</p>
            <button
              onClick={() => dispatch(saveErrorDismissed())}
              className="text-sm text-neutral-300 hover:text-white hover:underline"
            >
              dismiss
            </button>
          </div>
        )}

        {isLoading && <p className="text-center text-neutral-400 py-10">Loading your shows...</p>}

        {error && (
          <p className="border border-white p-4 text-white">{error}</p>
        )}

        {!isLoading && !error && shows.length === 0 && (
          <div className="border-2 border-dashed border-neutral-700 px-6 py-10 text-center">
            <p className="font-serif text-xl text-white">Your watchlist is empty</p>
            <p className="mt-1 text-neutral-400">Add a show you're watching above to start keeping track.</p>
          </div>
        )}

        {!isLoading && !error && shows.length > 0 && (
          <>
            <div className="flex flex-wrap gap-2 mb-4">
              {['All', 'Watching', 'Completed', 'Dropped'].map((status) => {
                const isActive = filter === status

                return (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-1.5 text-sm font-medium ${
                      isActive
                        ? 'bg-white text-black'
                        : 'border border-neutral-700 text-neutral-300 hover:border-white hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                )
              })}
            </div>

            {filteredShows.length === 0 ? (
              <p className="border border-neutral-800 bg-neutral-950 px-6 py-8 text-center text-neutral-400">
                No {filter.toLowerCase()} shows right now.
              </p>
            ) : (
              <ShowList shows={filteredShows} />
            )}

            <p className="mt-6 text-sm text-neutral-500">
              {remaining} {remaining === 1 ? 'show' : 'shows'} still watching
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default App
