# React Quiz Arena: Answers

Name: Emmanuel D. Buenaventura 
GitHub username: emmanueldejesus11

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because React's StrictMode runs effects twice in development (mount, cleanup, mount again), so the fetch inside useEffect(..., []) fires two times.
Actually: I saw 2 requests for questions.json in the Network tab.
P2: B, because the file doesn't exist, so the fetch fails or the response can't be read as JSON. The code jumps to catch, which sets status to 'error', and the page shows "Could not load the questions."
Actually: The page showed "Could not load the questions." and the Console showed an error.
P3: C, because 'strat' is not a case in the reducer, so it falls into the default branch, which throws new Error('Unknown action: strat'). React runs the reducer while rendering, and nothing catches the error, so React unmounts the whole app and the page goes blank with the error in the Console.
Actually: After clicking Start, the page went blank and the Console showed the error "Unknown action: strat".
P4: A, because the reducer only adds 10 points when action.option equals the correct answer, so a wrong pick adds 0. optionClass is calculated from answer and the correct index, so my pick turns red, the correct option turns green, and the other two fade.
Actually: I clicked "A string of HTML". It turned red, "JSX that describes the UI" turned green, the other two faded, and the points stayed at 0 / 120.
P5: B, because when I click, the Next button does not exist yet. It only renders after the answer state changes. So nextRef.current is still null, and calling .focus() on null throws an error in the Console.
Actually: The Console showed "Cannot read properties of null (reading 'focus')". The answer was still counted and Next appeared, because dispatch ran before the error and the useEffect focuses the button after the render. A ref only points to a DOM node after React has rendered it, which is why focus belongs in an effect.
P6: B, because when the status becomes 'finished', App stops rendering <Timer>. React unmounts it and runs the effect's cleanup function, which calls clearInterval. The reducer itself cannot clear a timer because it must stay pure.
Actually: When the game ended, the finish screen showed and the timer stopped. The cleanup cleared the interval when Timer was unmounted.
P7: B, because without the cleanup, StrictMode runs the effect twice in development. The first interval is never cleared, so two intervals are running and each dispatches 'tick', so 2 seconds disappear for every real second.
Actually: The timer counted down twice as fast, about 2 seconds per real second. Without clearInterval, the first interval from StrictMode's extra mount kept running.
P8: B, because every call to a hook creates its own separate state. Two components calling useLocalStorage('leaderboard', []) each get their own useState, so only localStorage is shared, not the React state.
Actually: The other component does not update right away. setScores in one component only changes its own state and writes to localStorage, and the other component keeps its old state until it reads localStorage again, for example after a refresh. A custom hook shares the logic, not the state.
P9: B, because each keystroke in the name box (A, n, a) changes the name state, so FinishScreen re-renders, and Leaderboard re-renders and sorts again every time, so 3 logs.
Actually: Typing "Ana" logged "sorting" 3 times. The sort ran on every render even though the scores did not change. After wrapping it in useMemo with [scores], typing logged nothing, and saving a score logged once.
P10: B, because Header is outside the SettingsContext provider, so useContext returns the default value null, and destructuring difficulty from null crashes the page.
Actually: The page went blank and the Console showed an error that it cannot destructure difficulty because the value is null. A component can only read a context if it is rendered inside the provider.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: The page was blank and the Console showed "Too many re-renders". onClick={giveBonus()} calls the function while the component renders instead of waiting for a click. giveBonus calls setXp, which triggers another render, which calls giveBonus again, in an infinite loop. Fix: pass the function itself, onClick={giveBonus}, not the result of calling it

Bug 2: After typing one letter, the input lost focus and I had to click it again for every letter. NameField was defined inside PlayerCard, so every render created a brand new component function. React saw a different component type, unmounted the old input and mounted a new one, which lost the focus. Fix: define NameField outside PlayerCard and pass name and setName as props.

Bug 3: Bonus +5 XP added only 1 XP per click. xp is a snapshot of the value for this render, so all five setXp(xp + 1) calls used the same old value (0 + 1). React batches them and the last one wins. Fix: use the updater form setXp((x) => x + 1), so each update starts from the latest value.
 
Bug 4: The badge did not appear when I clicked Earn a badge. It only showed up later, when something else re-rendered the page. badges.push() changed the existing state array in place, and setBadges(badges) passed the same array reference, so React saw no change and skipped the re-render. State must never be mutated. Fix: create a new array with setBadges([...badges, newBadge]).

Bug 5: A lone 0 showed under the buttons before the first badge. badges.length && <ul>...</ul> returns the number 0 when the array is empty, and React renders the number 0 on the page (only false, null and undefined render nothing). Fix: use a real boolean condition, badges.length > 0 && ...
