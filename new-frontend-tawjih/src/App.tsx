import React from 'react';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import { store } from './store/index';
import i18n from './i18n/index';
import AppRouter from './router/AppRouter';

function App() {
  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <AppRouter />
      </I18nextProvider>
    </Provider>
  );
}

export default App;
