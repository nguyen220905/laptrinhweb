import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Typography, Card, CardMedia, CardContent, CircularProgress, Divider, Box, Avatar, IconButton } from '@mui/material';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import fetchModel from '../../lib/fetchModelData';

function formatDate(isoString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(isoString).toLocaleDateString(undefined, options);
}

export default function UserPhotos({ advancedFeatures, setCurrentContext }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Extra credit stepper state
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setLoading(true);
    setCurrentIndex(0); // reset stepper when user changes
    Promise.all([
      fetchModel(`/user/${userId}`),
      fetchModel(`/photosOfUser/${userId}`)
    ])
      .then(([userData, photoData]) => {
        setUser(userData);
        setPhotos(photoData);
        setCurrentContext(`Photos of ${userData.first_name} ${userData.last_name}`);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setCurrentContext('Photos Not Found');
        setLoading(false);
      });
  }, [userId, setCurrentContext]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><CircularProgress /></div>;
  if (!user || photos.length === 0) return <Typography color="textSecondary">No photos found for this user.</Typography>;

  const handleNext = () => {
    if (currentIndex < photos.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const renderPhoto = (photo) => (
    <Card key={photo._id} sx={{ mb: 4, borderRadius: 3, overflow: 'hidden', bgcolor: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
      {/* We serve images statically or use placeholders if no image server. For this lab without images provided, we use a beautiful placeholder. */}
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="auto"
          image={`https://picsum.photos/seed/${photo._id}/800/500`}
          alt="User photo"
          sx={{ maxHeight: 600, objectFit: 'contain', bgcolor: '#000' }}
        />
        <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
          <Typography variant="caption" sx={{ color: '#fff' }}>
            Posted exactly at {formatDate(photo.date_time)}
          </Typography>
        </Box>
      </Box>
      
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Comments</Typography>
        {photo.comments && photo.comments.length > 0 ? (
          photo.comments.map((c) => (
            <Box key={c._id} sx={{ mb: 2, p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Avatar sx={{ width: 24, height: 24, mr: 1, bgcolor: 'var(--primary-color)' }}>
                  {c.user.first_name[0]}
                </Avatar>
                <Typography variant="body2" component={Link} to={`/users/${c.user._id}`} sx={{ color: 'var(--secondary-color)', textDecoration: 'none', fontWeight: 'bold' }}>
                  {c.user.first_name} {c.user.last_name}
                </Typography>
                <Typography variant="caption" sx={{ ml: 'auto', color: 'var(--text-secondary)' }}>
                  {formatDate(c.date_time)}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ pl: 4 }}>
                {c.comment}
              </Typography>
            </Box>
          ))
        ) : (
          <Typography variant="body2" color="textSecondary">No comments yet. Be the first!</Typography>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ animation: 'fadeIn 0.5s' }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }} className="gradient-text">
        {user.first_name}'s Gallery
      </Typography>

      {advancedFeatures ? (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <IconButton onClick={handlePrev} disabled={currentIndex === 0} sx={{ color: 'var(--primary-color)' }}>
              <ArrowBack />
            </IconButton>
            <Typography variant="body1">
              Photo {currentIndex + 1} of {photos.length}
            </Typography>
            <IconButton onClick={handleNext} disabled={currentIndex === photos.length - 1} sx={{ color: 'var(--primary-color)' }}>
              <ArrowForward />
            </IconButton>
          </Box>
          {renderPhoto(photos[currentIndex])}
        </Box>
      ) : (
        <Box>
          {photos.map(renderPhoto)}
        </Box>
      )}
    </Box>
  );
}
