import express from 'express';
import cors from 'cors';
import * as models from './modelData/models.js';

const app = express();
app.use(cors()); // Allow cross-origin requests from the React app

app.get('/', (req, res) => {
  res.send('Photo Sharing API Server is running');
});

// /test/info - Returns models.schemaInfo()
app.get('/test/info', (req, res) => {
  const info = models.schemaInfo();
  if (!info) {
    res.status(500).send('No schema info found');
    return;
  }
  res.json(info);
});

// /user/list - Returns models.userListModel()
app.get('/user/list', (req, res) => {
  res.json(models.userListModel());
});

// /user/:id - Returns models.userModel(id)
app.get('/user/:id', (req, res) => {
  const user = models.userModel(req.params.id);
  if (!user) {
    res.status(400).send('User not found');
    return;
  }
  res.json(user);
});

// /photosOfUser/:id - Returns models.photoOfUserModel(id)
app.get('/photosOfUser/:id', (req, res) => {
  const photos = models.photoOfUserModel(req.params.id);
  if (!photos) {
    res.status(400).send('Photos not found for user');
    return;
  }
  res.json(photos);
});

const server = app.listen(8081, () => {
  const port = server.address().port;
  console.log(`Listening at http://localhost:${port} exporting the directory \`modelData\``);
});
