const Poster = (props) => {
  const {show} = props

  if (show.image && show.image.medium) {
    return <img src={show.image.medium} alt="" className="w-11 shrink-0" />
  }

  return <div className="h-16 w-11 shrink-0 border border-neutral-800 bg-neutral-900" />
}

export default Poster
