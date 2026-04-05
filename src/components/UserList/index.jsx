import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemText, Divider, CircularProgress, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModel('/user/list')
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}><CircularProgress /></div>;

  return (
    <div>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>
        Directory
      </Typography>
      <Divider sx={{ mb: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
      <List component="nav">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem 
              component={Link} 
              to={`/users/${user._id}`}
              className="smooth-transition"
              sx={{
                '&:hover': {
                  bgcolor: 'rgba(99, 102, 241, 0.1)',
                  borderRight: '3px solid var(--primary-color)'
                }
              }}
            >
              <ListItemText 
                primary={`${user.first_name} ${user.last_name}`} 
                primaryTypographyProps={{ fontWeight: 'medium' }}
              />
            </ListItem>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}
