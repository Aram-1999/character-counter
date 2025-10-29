import type { StatsDisplayProps } from "../types";

function StatsDisplay({ stats, showReadingTime, minWords, maxWords, children}: StatsDisplayProps) {
    let wordsStyle = 'text-green-700'
    if (minWords && stats.wordCount < minWords) {
        wordsStyle = 'text-red-500'
    }
    if (maxWords && stats.wordCount > maxWords) {
        wordsStyle = 'text-red-500'
    }
  return (
    <div className="flex flex-wrap justify-around">
      <div>
        <p className='text-gray-600 text-center'>Characters</p>
        <p className='text-xl font-bold text-center'>{stats.characterCount}</p>
      </div>
      <div>
        <p className='text-gray-600 text-center'>Words</p>
        <p className={`text-xl font-bold text-center ${wordsStyle}`}>{stats.wordCount}</p>
        <p className='text-gray-500 text-sm'>
            {(minWords && minWords>=0) && <span>Min: {minWords}</span>} 
            {(minWords && maxWords) && <span> | </span>}
            {(maxWords && maxWords>0) && <span>Max: {maxWords}</span>} </p>
      </div>
      {showReadingTime && (
        <div>
          <p className='text-gray-600'>Reading Time</p>
          <DisplayTime minutes={stats.readingTime} />
        </div>
      )}
      {children}
    </div>
  );
}

type DisplayTimeProps = {
  minutes: number;
};

export function DisplayTime({ minutes }: DisplayTimeProps) {
  let seconds = Math.round(minutes * 60)
  const minute = Math.floor(seconds / 60);
  seconds = seconds % 60;

  let time;
  if (seconds > 9) {
    time= '00:' + seconds
  } else {
    time = '00:0' + seconds 
  }

  if (minute > 9) {
    time =minute + time.slice(2)
  } else {
    time = "0" + minute + time.slice(2)
  }

  return (
    <p className='text-xl font-bold text-center'>
      {time}
    </p>
  );
}

export default StatsDisplay;
