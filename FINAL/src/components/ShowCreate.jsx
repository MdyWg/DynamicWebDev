import {useState} from 'react'
import {useDispatch} from 'react-redux'
import ShowForm from './ShowForm'
import {addShow} from '../features/showsSlice'

const EMPTY = {
  title: '',
  episode: '',
  totalEpisodes: '',
  dropped: false,
}

const ShowCreate = () => {
  const dispatch = useDispatch()
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleSubmit = async (show) => {
    const result = await dispatch(addShow(show))

    if (result.type === addShow.rejected.type) {
      throw new Error(result.payload)
    }

    setIsOpen(false)
  }

  return (
    <div className="mb-8">
      <button
        onClick={handleToggle}
        className="text-sm text-neutral-300 hover:text-white hover:underline"
      >
        {isOpen ? 'Hide manual add' : 'Add manually'}
      </button>

      {isOpen && (
        <div className="mt-3 border border-neutral-800 bg-neutral-950 p-4">
          <ShowForm idPrefix="new" initialValues={EMPTY} submitLabel="Add" onSubmit={handleSubmit} />
        </div>
      )}
    </div>
  )
}

export default ShowCreate
