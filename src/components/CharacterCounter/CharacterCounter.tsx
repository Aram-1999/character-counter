import { useState } from "react";
import type { CharacterCounterProps } from "../types";
import type { TextStats } from "../types";
import TextInput from "../TextInput/TextInput";
import StatsDisplay, { DisplayTime } from "../StatsDisplay/StatsDisplay";

function CharacterCounter({
  minWords,
  maxWords,
  targetReadingTime,
}: CharacterCounterProps) {
  const [textStats, setTextStats] = useState<TextStats>({
    characterCount: 0,
    wordCount: 0,
    readingTime: 0,
  });
  const handleTextInput = (inputValue: string) => {
    const wordCount = inputValue.split(/\s+/).filter(word => word !== '').length;
    setTextStats({
      characterCount: inputValue.length,
      wordCount: wordCount,
      readingTime: wordCount / 200,
    });
  };
  return (
    <div>
      <TextInput onTextChange={handleTextInput} initalValue="Example text"/>
      <StatsDisplay
        stats={textStats}
        showReadingTime={true}
        minWords={minWords}
        maxWords={maxWords}
      >
        {targetReadingTime && (
          <div>
            <p className='text-gray-600'>Target Time</p>
            <DisplayTime minutes={targetReadingTime} />
          </div>
        )}
      </StatsDisplay>
    </div>
  );
}

export default CharacterCounter;