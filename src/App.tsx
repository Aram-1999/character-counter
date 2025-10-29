import CharacterCounter from "./components/CharacterCounter/CharacterCounter";

function App() {
  return (
    <div className="m-3">
      <h1 
        className='text-4xl mb-8 text-center'
      >Character Counter App</h1>
      <CharacterCounter minWords={5} maxWords={25} targetReadingTime={5}/>
    </div>
  );
}

export default App;
