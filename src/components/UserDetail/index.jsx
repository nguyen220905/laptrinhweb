import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Typography, Grid, Button, CircularProgress, Box, Chip } from '@mui/material';
import fetchModel from '../../lib/fetchModelData';

export default function UserDetail({ setCurrentContext }) {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchModel(`/user/${userId}`)
      .then((data) => {
        setUser(data);
        setCurrentContext(`${data.first_name} ${data.last_name}`);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setCurrentContext('User Not Found');
        setLoading(false);
      });
  }, [userId, setCurrentContext]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><CircularProgress /></div>;
  if (!user) return <Typography color="error">User not found.</Typography>;

  return (
    <Box sx={{ p: 2, animation: 'fadeIn 0.5s' }}>
      <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }} className="gradient-text">
        {user.first_name} {user.last_name}
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 1, mb: 4 }}>
        <Chip label={user.location} color="primary" variant="outlined" />
        <Chip label={user.occupation} color="secondary" variant="outlined" />
      </Box>

      <Typography variant="h6" sx={{ color: 'var(--text-secondary)', mb: 2 }}>
        About
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
        {user.description}
      </Typography>

      <Button 
        variant="contained" 
        component={Link} 
        to={`/photos/${user._id}`}
        sx={{ 
          background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
          padding: '10px 30px',
          borderRadius: '30px',
          fontWeight: 'bold',
          textTransform: 'none',
          fontSize: '1.1rem'
        }}
        className="smooth-transition"
      >
        View Photos
      </Button>
    </Box>
  );
}
