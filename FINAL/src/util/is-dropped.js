import isCompleted from './is-completed'

const isDropped = (show) => {
  return show.dropped === true && !isCompleted(show)
}

export default isDropped
