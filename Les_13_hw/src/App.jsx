// import GlobalContext from "./context";
import CustomProvider from "./components/provider";
import LanguageSwitcher from "./components/languageSwitcher";
import TextComponent from "./components/textComponent";


function App() {

  return (
    <div >
      <CustomProvider >
        <LanguageSwitcher />
        <TextComponent />
      </CustomProvider>
    </div>
  );
}
export default App;