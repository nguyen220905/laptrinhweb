import React from 'react';
import { AppBar, Toolbar, Typography, FormControlLabel, Checkbox } from '@mui/material';

export default function TopBar({ advancedFeatures, setAdvancedFeatures, currentContext }) {
  return (
    <AppBar position="static" sx={{ bgcolor: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,0,0,0.1)' }} elevation={0}>
      <Toolbar>
        <Typography variant="h6" color="inherit" sx={{ flexGrow: 1, fontWeight: 'bold' }} className="gradient-text">
          phạm quang nguyên b23dcdt181
        </Typography>

        <FormControlLabel
          control={
            <Checkbox 
              checked={advancedFeatures}
              onChange={(e) => setAdvancedFeatures(e.target.checked)}
              sx={{ color: 'var(--text-secondary)', '&.Mui-checked': { color: 'var(--primary-color)' } }}
            />
          }
          label="Enable Advanced Features"
          sx={{ mr: 4 }}
        />

        <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
          {currentContext || 'Home'}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
