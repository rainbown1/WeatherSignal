import logo from './logo.svg';
import './App.css';

function SearchBar() {
  return(
 <div className="p-4 bg-gray-100">
  <form className="w-full max-w-md mx-auto">
    <input 
      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      type="text" 
      placeholder="Buscar..." 
    />
  </form>
</div>
  );
}

function App() {
  return (
      <SearchBar></SearchBar>
  );
}

export default App;
