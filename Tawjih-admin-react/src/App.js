import Router from "./route/Index";
import ThemeProvider from "./layout/provider/Theme";
import { LanguageProvider } from "./context/i18n";
import { Provider } from 'react-redux';
import store from './mes-composants/store';
import AuthProvider from './context/AuthProvider';


const App = () => {
  return (
    <Provider store={store}>
      <AuthProvider>
        <LanguageProvider>
          <ThemeProvider>
            <Router />
          </ThemeProvider>
        </LanguageProvider>
      </AuthProvider>
    </Provider>
  );
};
export default App;