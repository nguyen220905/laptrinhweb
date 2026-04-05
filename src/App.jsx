import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { Grid, Paper, ThemeProvider, createTheme, Box } from '@mui/material';
import './index.css';

import TopBar from './components/TopBar';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import UserPhotos from './components/UserPhotos';

// Light theme for rich appearance
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#4f46e5' },
    secondary: { main: '#ec4899' },
    background: { default: '#f8fafc', paper: '#ffffff' },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
  },
});

export default function App() {
  const [advancedFeatures, setAdvancedFeatures] = useState(false);
  const [currentContext, setCurrentContext] = useState('');

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
          {/* Top App Bar */}
          <TopBar 
            advancedFeatures={advancedFeatures}
            setAdvancedFeatures={setAdvancedFeatures}
            currentContext={currentContext}
          />

          {/* Main Content Area */}
          <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden', p: 2, gap: 2 }}>
            {/* Side Bar Container */}
            <Box sx={{ width: { xs: '100%', sm: '25%' }, height: '100%' }}>
              <Paper className="glass-panel" sx={{ height: '100%', overflow: 'auto', borderRadius: 2, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                <UserList />
              </Paper>
            </Box>

            {/* Main Details Container */}
            <Box sx={{ width: { xs: '100%', sm: '75%' }, height: '100%' }}>
              <Paper className="glass-panel" sx={{ height: '100%', overflow: 'auto', p: 3, borderRadius: 2 }}>
                <Routes>
                  <Route path="/" element={<Navigate to="/users" />} />
                  <Route path="/users" element={<div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Welcome to the Photo Sharing App! Please select a user from the sidebar.</div>} />
                  <Route path="/users/:userId" element={<UserDetail setCurrentContext={setCurrentContext} />} />
                  <Route path="/photos/:userId" element={<UserPhotos advancedFeatures={advancedFeatures} setCurrentContext={setCurrentContext} />} />
                </Routes>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}
