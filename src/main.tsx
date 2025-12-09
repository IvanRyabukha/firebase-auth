import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Root } from './app/routes/Root.tsx';
import { Provider } from 'react-redux';
import { store } from './app/store/store.ts';
import { initAuthListener } from './app/api/initAuthListener/initAuthListener.ts'

initAuthListener();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <Root />
    </Provider>
  </StrictMode>,
);
