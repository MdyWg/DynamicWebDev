import {useSelector, useDispatch} from 'react-redux'
import Poster from './Poster'
import {fetchSeasons, selectResults, selectIsLoadingSeasons} from '../features/searchSlice'

const SearchResults = () => {
  const dispatch = useDispatch()
  const results = useSelector(selectResults)
  const isLoadingSeasons = useSelector(selectIsLoadingSeasons)

  return (
    <div className="mt-3">
      <h2 className="text-xs font-medium uppercase tracking-wider text-neutral-400">
        Closest matches on TVmaze
      </h2>
      <ul className="mt-2 divide-y divide-neutral-800">
        {results.map((show) => {
          return (
            <li key={show.id}>
              <button
                onClick={() => dispatch(fetchSeasons(show))}
                disabled={isLoadingSeasons}
                className="flex w-full items-center gap-3 py-2 text-left hover:bg-neutral-900 disabled:opacity-50"
              >
                <Poster show={show} />
                <span className="min-w-0">
                  <span className="block font-medium text-white">{show.name}</span>
                  <span className="block text-sm text-neutral-400">
                    {show.premiered ? show.premiered.slice(0, 4) : 'Year unknown'}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default SearchResults
