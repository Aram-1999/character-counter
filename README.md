# Character and Word Counter

The app includes an input field prefilled with the text “Example text”, along with real-time counters for characters, words, reading time, and target time. The character counter displays the total number of characters, including spaces and newlines. The word counter shows the total number of words, as well as the minimum and maximum word limits. If the word count is within the valid range, the counter appears green; otherwise, it turns red. The reading time is calculated based on an average reading speed of 200 words per minute and is displayed in a minutes:seconds format. The target time indicates the desired duration for the text. Here are some example uses of the app: 

![how the app looks when the page loads](src/assets/inital%20load.png)

*This is how the page looks when loaded*

![390 word enteries](src/assets/390%20words.png)

*This is the app with 390 words*

![a valid input](src/assets/22%20words.png)

*In this instance the app has a valid number of words*


## React Components

The app has three components - TextInput, StartDisplay, and CharacterCounter.

### TextInput

TextInput component displayes the text input field and updates the value of the input field with every change. It accepts an onTextChange callback that is called on every keystroke, a placeholder for custom placeholder text (defaulting to "Start Typing..."), and an initalValue for prefilled text. The component manages its own state using useState and triggers the callback on initial render via useEffect.

### StatsDisplay

StatsDisplay displays the real time statistics of character count, word count, reading time, and target time. The time is displayed in "mm:ss" format where m - minute, and s - second. 

### CharacterCounter

It tracks the number of characters (including spaces and newlines), words, and estimated reading time based on an average speed of 200 words per minute. The component accepts minWords and maxWords to validate the word count and optionally displays a targetReadingTime. As the user types, the statistics update live, and the StatsDisplay component visually presents the counts and reading time, making it easy to monitor text length and reading duration in real time.