# Show Watchlist
Slides: https://docs.google.com/presentation/d/1iReI3dLUZi7ReXMYzAj2La64yWAUqaOeUo-oqqItiEs/edit?usp=sharing
## What/Who it's for
The app is a show watchlist tracker for people to keep track of their watch history. You can search for a show on TVmaze or add it manually, and mark shows as watching, completed or dropped.

This is an extension of my midterm project.

## How to run it

Install dependencies:

```
npm install
```

Run in two separate terminals:

```
npm run server
```

```
npm run dev
```

To check the build:

```
npm run build
```

## What I used from the list

- **createAsyncThunk**: Every server call is a thunk in a slice. `fetchShows`, `addShow`, `removeShow` and `editShow` are in showsSlice, and `searchTvShows` and `fetchSeasons` are in searchSlice. Each one handles pending, fulfilled and rejected in extraReducers, which is what shows the loading text and the error messages.
- **rejectWithValue**: Every thunk returns a custom message when it fails, like *Could not delete "sow". Try again.*, instead of a stack trace.
- **Real form validation and accessible errors**: Add manually and edit share a ShowForm. The title is required, episode and total have to be whole numbers, the episode can't be more than the total, and a completed show can't be dropped. Errors only show after you leave a field (touched and onBlur) or press submit. The button says "Saving..." and is disabled while isSubmitting so it can't save twice, and if the save fails the form keeps what you typed. When a field has an error, its input gets aria-invalid, and aria-describedby points to the error message that is showing.
- **Selectors**: The "still watching" count and the filtered list (All / Watching / Completed / Dropped) are both selectors in showsSlice. They are worked out from the shows, not stored.
- **More than one slice and extraReducers**: showsSlice is my shows and searchSlice is the TVmaze results. When `addShow.fulfilled` happens, both slices respond. showsSlice adds the show, and searchSlice resets so the search closes by itself.

## Architecture

At the midterm I used context but this app was small enough that props would have worked too, since the data only goes App → ShowList → ShowItem → ShowEdit. I still picked Context because each component takes only what it needs from useShowsContext().

For the final I switched to Redux Toolkit. The reason was errors. In the Context version, only fetchShows had a try/catch, so if the server was down and I added, edited or deleted a show, nothing happened and nothing told me otherwise. Fixing that in Context meant writing a try/catch and the loading and error state by hand in every function. With thunks, every request gets a rejected case, and the slice decides what each one means.

## What broke

- **form cleared even when save failed.** Dispatching a thunk doesn't throw when it fails, so the form's catch never ran and it cleared what I typed. I saw the rejected action in the Redux devtools while the form was still empty. Now ShowCreate and ShowItem check `result.type === addShow.rejected.type` and throw, so the form only clears when the save actually worked.
- **A console warning from my filtered list selector.** The console said "Selector unknown returned a different result when called with the same parameters." filter returns a new array every time, so React-Redux thought the result had changed. I used createSelector from Week 11, which only filters again when the shows or the filter change.
- **ShowForm got too long.** After adding validation and the Dropped checkbox it was over 200 lnes because the label, input and error message were repeated three times. I moved them into FormField and the rules into validate-show.js to organize.

## Additional Things to Add

From my midterm list, these are done:
- ~~Look up the total episodes automatically from an API (Jikan for anime, TVmaze for other TV) instead of typing it in~~ (TVmaze)
- ~~Proper form validation with messages next to the field instead of the browser's pop-ups, and a submit button that can't save twice~~
- ~~More statuses than Watching and Completed~~ 

dd:
- Plan to watch as another status. I left it out because a stored status could disagree with the episode count, and I'd need to decide which one wins first
- Sort alphabetically and by date
- Some way to prevent duplicate shows from being added