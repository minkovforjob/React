import BlogSettingsProvider from './components/blogSettingsProvider';
import './App.css'
import SettingsPanel from './components/settingsPanel';
import Article from './components/article';

function App() {
  console.log("app");
  return (
    <div className="mainCont">
      {/** провайдер, чтобы этим эл-ам бул доступен контекст*/}
      <h3>Settings</h3>

      <BlogSettingsProvider>
        <SettingsPanel />
        <Article />
      </BlogSettingsProvider>
    </div>
  );
}

export default App

