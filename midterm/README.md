# Show Watchlist

## What/Who it's for
The app is a show watchlist tracker for people to keep track of their watch history.

## User story
As someone who used to watch a lot of anime and has a tendency to start off new shows without finishing old ones, I want to keep track of how many episodes I've already watched, so that I can remember where I left off in the show.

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

## Props or Context

I used context but this app is small enough that props would have worked too, since the data only goes App → ShowList → ShowItem → ShowEdit. I still picked Context because each component takes only what it needs from useShowsContext(). It came in handy when I removed the done checkbox, where I deleted toggleShowById from the context and ShowItem, and ShowList did not change at all. I think it would also be useful if I were to add more features in the future that required me to add new actions. 

## Additional Things to Add
- Look up the total episodes automatically from an API (Jikan for anime, TVmaze for other TV) instead of typing it in
- Proper form validation with messages next to the field instead of the browser's pop-ups, and a submit button that can't save twice
- More statuses than Watching and Completed, like Plan to watch or Dropped (select input next to show title)
- Sort by progress, so the shows I'm closest to finishing are at the top
- Sort alphabetically and by date

## Developer checklist (before)

1. Create new state in ShowCreate for episode, starting with ''
2. Add a new handler in ShowCreate for the episode 


