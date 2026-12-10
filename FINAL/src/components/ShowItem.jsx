import {useState} from 'react'
import {useDispatch} from 'react-redux'
import ShowForm from './ShowForm'
import isCompleted from '../util/is-completed'
import isDropped from '../util/is-dropped'
import {removeShow, editShow} from '../features/showsSlice'

const ShowItem = (props) => {
  const {show} = props
  const dispatch = useDispatch()
  // THIS one belongs here. Whether this row is showing its edit form is
  // nobody else's business -- App does not care, the other rows do not care.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = () => {
    dispatch(removeShow(show))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleCancel = () => {
    setShowEdit(false)
  }

  const handleSubmit = async (values) => {
    const result = await dispatch(editShow({...show, ...values}))

    if (result.type === editShow.rejected.type) {
      throw new Error(result.payload)
    }

    setShowEdit(false)
  }

  if (showEdit) {
    const initialValues = {
      title: show.title,
      episode: show.episode ?? '',
      totalEpisodes: show.totalEpisodes ?? '',
      dropped: show.dropped || false,
    }

    return (
      <div className="py-4">
        <ShowForm
          idPrefix={`show-${show.id}`}
          initialValues={initialValues}
          submitLabel="Save"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          allowDrop
        />
      </div>
    )
  }

  const completed = isCompleted(show)
  const dropped = isDropped(show)

  const badgeClass = () => {
    if (completed) {
      return 'border-white bg-white text-black'
    }
    if (dropped) {
      return 'border-neutral-700 text-neutral-500'
    }
    return 'border-neutral-600 text-white'
  }

  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <span
        className={`min-w-0 font-medium ${completed || dropped ? 'text-neutral-500' : 'text-white'}`}
      >
        {show.title}
      </span>

      <div className="flex items-center gap-3 text-sm">
        <span className={`border px-2.5 py-0.5 font-medium ${badgeClass()}`}>
          {dropped && 'Dropped · '}Ep {show.episode || 0} / {show.totalEpisodes || '?'}
        </span>
        <button onClick={handleEditClick} className="text-neutral-300 hover:text-white hover:underline">
          edit
        </button>
        <button onClick={handleDelete} className="text-neutral-300 hover:text-white hover:underline">
          delete
        </button>
      </div>
    </div>
  )
}

export default ShowItem
