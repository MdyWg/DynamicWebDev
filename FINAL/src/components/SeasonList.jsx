import {useState} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import Poster from './Poster'
import {addShow} from '../features/showsSlice'
import {selectSelectedShow, selectSeasons} from '../features/searchSlice'

const SeasonList = () => {
  const dispatch = useDispatch()
  const selectedShow = useSelector(selectSelectedShow)
  const seasons = useSelector(selectSeasons)
  const [addingSeasonId, setAddingSeasonId] = useState(null)

  const handleAddSeason = async (season) => {
    const title =
      seasons.length === 1 ? selectedShow.name : `${selectedShow.name} Season ${season.number}`

    setAddingSeasonId(season.id)
    await dispatch(
      addShow({
        title,
        episode: 0,
        totalEpisodes: season.episodeOrder || null,
      })
    )
    setAddingSeasonId(null)
  }

  return (
    <div className="mt-3">
      <div className="flex items-center gap-3">
        <Poster show={selectedShow} />
        <p className="min-w-0 flex-1 font-medium text-white">{selectedShow.name}</p>
      </div>

      {seasons.length === 0 && (
        <p className="mt-3 text-sm text-neutral-400">TVmaze has no seasons listed for this show.</p>
      )}

      {seasons.length > 0 && (
        <ul className="mt-3 divide-y divide-neutral-800">
          {seasons.map((season) => {
            return (
              <li key={season.id} className="flex items-center justify-between gap-4 py-2">
                <span className="text-sm text-white">
                  Season {season.number}
                  <span className="text-neutral-400">
                    {' · '}
                    {season.episodeOrder
                      ? `${season.episodeOrder} episodes`
                      : 'episodes not announced yet'}
                  </span>
                </span>
                <button
                  onClick={() => handleAddSeason(season)}
                  disabled={addingSeasonId !== null}
                  className="shrink-0 border border-neutral-700 px-3 py-1 text-sm text-neutral-300 hover:border-white hover:text-white disabled:opacity-50"
                >
                  {addingSeasonId === season.id ? 'Adding...' : 'Add'}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default SeasonList
