import {useState} from 'react'
import FormField from './FormField'
import validateShow from '../util/validate-show'

const ShowForm = (props) => {
  const {idPrefix, initialValues, submitLabel, onSubmit, onCancel, allowDrop} = props
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const errors = validateShow(values)

  const showError = (field) => {
    return touched[field] ? errors[field] : undefined
  }

  const handleChange = (event) => {
    const {name, value, type, checked} = event.target

    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleBlur = (event) => {
    setTouched({
      ...touched,
      [event.target.name]: true,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched({title: true, episode: true, totalEpisodes: true, dropped: true})

    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      await onSubmit({
        title: values.title.trim(),
        episode: values.episode === '' ? 0 : Number(values.episode),
        totalEpisodes: values.totalEpisodes === '' ? null : Number(values.totalEpisodes),
        dropped: values.dropped,
      })
      setValues(initialValues)
      setTouched({})
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start"
    >
      <FormField
        required
        type="text"
        id={`${idPrefix}-title`}
        label="Title"
        name="title"
        value={values.title}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="Show title"
        error={showError('title')}
        className="min-w-0 flex-1"
      />

      <FormField
        type="number"
        min="0"
        max={values.totalEpisodes || undefined}
        id={`${idPrefix}-episode`}
        label="Episode"
        name="episode"
        value={values.episode}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="0"
        error={showError('episode')}
        className="sm:w-28"
      />

      <FormField
        type="number"
        min="1"
        id={`${idPrefix}-totalEpisodes`}
        label="Total"
        name="totalEpisodes"
        value={values.totalEpisodes}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="?"
        error={showError('totalEpisodes')}
        className="sm:w-28"
      />

      {allowDrop && (
        <div className="sm:w-full">
          <label
            htmlFor={`${idPrefix}-dropped`}
            className="inline-flex items-center gap-2 text-sm text-neutral-300"
          >
            <input
              type="checkbox"
              id={`${idPrefix}-dropped`}
              name="dropped"
              checked={values.dropped}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('dropped') ? true : undefined}
              aria-describedby={showError('dropped') ? `${idPrefix}-dropped-error` : undefined}
              className="h-4 w-4 accent-white"
            />
            Dropped
          </label>
          {showError('dropped') && (
            <p id={`${idPrefix}-dropped-error`} className="mt-1 text-sm text-red-400">
              {errors.dropped}
            </p>
          )}
        </div>
      )}

      <div className={`flex gap-2 ${onCancel ? 'sm:w-full sm:justify-end' : 'sm:mt-5'}`}>
        <button
          disabled={isSubmitting}
          className="flex-1 bg-white px-5 py-2 font-medium text-black hover:bg-neutral-200 disabled:opacity-50 sm:flex-none"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1 border border-neutral-700 px-4 py-2 text-neutral-300 hover:border-white hover:text-white disabled:opacity-50 sm:flex-none"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ShowForm
