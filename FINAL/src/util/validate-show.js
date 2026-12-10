const isWholeNumber = (value) => {
  return Number.isInteger(Number(value))
}

const validateShow = (values) => {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'Give the show a title'
  }

  if (values.episode !== '' && (!isWholeNumber(values.episode) || Number(values.episode) < 0)) {
    errors.episode = 'Use a whole number, 0 or more'
  }

  if (
    values.totalEpisodes !== '' &&
    (!isWholeNumber(values.totalEpisodes) || Number(values.totalEpisodes) < 1)
  ) {
    errors.totalEpisodes = 'Use a whole number, 1 or more'
  }

  if (
    !errors.episode &&
    !errors.totalEpisodes &&
    values.totalEpisodes !== '' &&
    Number(values.episode) > Number(values.totalEpisodes)
  ) {
    errors.episode = `This show only has ${values.totalEpisodes} episodes`
  }

  if (
    values.dropped &&
    !errors.episode &&
    !errors.totalEpisodes &&
    values.totalEpisodes !== '' &&
    Number(values.episode) >= Number(values.totalEpisodes)
  ) {
    errors.dropped = "Completed shows can't be dropped"
  }

  return errors
}

export default validateShow
