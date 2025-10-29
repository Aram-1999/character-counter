import { useState } from "react"
import ColorInput from "./ColorInput";

function ColorPicker() {
    const [color, setColor] = useState('white');

    const handleColorChange = (newColor: string) => {
        setColor(newColor)
    } 

    return (
        <div style={{backgroundColor: color, height: '200px'}}>
            <h2>Color Picker: {color}</h2>

            <ColorInput onColorChange={handleColorChange}/>
        </div>
    )
}

export default ColorPicker