import type { TextInputProps } from "../types";
import {useState, useEffect } from "react";

function TextInput({
  onTextChange,
  placeholder = "Start Typing...",
  initalValue = '',
}: TextInputProps) {
    const [value, setValue] = useState(initalValue)
    useEffect(() => onTextChange(value),[])
  return (
    <div>
      <textarea
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
            setValue(e.target.value)
            onTextChange(e.target.value)
        }}
        rows={6}
      />
    </div>
  );
}

export default TextInput;
