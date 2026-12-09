
import './App.css'
import Header from './components/header';
import Hero from './components/hero';
function App() {
  console.log("App");
  return (
    <div className='mainCont'>
      {/* <h1>App</h1> */}
      <Header />
      <Hero />
    </div>
  );
}

export default App
