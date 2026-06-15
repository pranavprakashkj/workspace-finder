/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider, useSelector } from 'react-redux';
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { store, RootState } from './reducers/store';
import { mantineTheme, styledTheme, styledDarkTheme } from './theme';
import Layout from './components/shared-ui/Layout';
import Home from './containers/Home';
import SavedPlaces from './containers/SavedPlaces';
import CommunityFeed from './containers/CommunityFeed';
import Bookings from './containers/Bookings';
import VenueDetail from './containers/VenueDetail';
import Profile from './containers/Profile';
import './index.css';

const AppContent: React.FC = () => {
  const themeMode = useSelector((state: RootState) => state.ui.themeMode);

  // Sync styled-components theme with active light/dark state
  const computedTheme = themeMode === 'dark' ? styledDarkTheme : styledTheme;

  return (
    <MantineProvider theme={mantineTheme} forceColorScheme={themeMode}>
      <ThemeProvider theme={computedTheme}>
        <ModalsProvider>
          <Notifications position="top-right" zIndex={1000} />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Home />} />
                <Route path="saved" element={<SavedPlaces />} />
                <Route path="community" element={<CommunityFeed />} />
                <Route path="bookings" element={<Bookings />} />
                <Route path="venue/:id" element={<VenueDetail />} />
                <Route path="profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ModalsProvider>
      </ThemeProvider>
    </MantineProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppContent />
    </Provider>
  </React.StrictMode>
);
