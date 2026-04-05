function userListModel() {
  return [
    { _id: '57231f1a30e4351f4e9f4bd7', first_name: 'trần', last_name: 'duy anh', location: 'Hanoi', description: 'Creator of the Photo App.', occupation: 'student ptit' },
    { _id: '57231f1a30e4351f4e9f4bd8', first_name: 'lê', last_name: 'đăng khoa', location: 'Hanoi', description: 'Co-creator of the Photo App.', occupation: 'student ptit' },
    { _id: '57231f1a30e4351f4e9f4bd9', first_name: 'nguyễn', last_name: 'mai quỳnh', location: 'Hanoi', description: 'Mother of Homer.', occupation: 'student ptit' }
  ];
}

function userModel(user_id) {
  const users = userListModel();
  return users.find((user) => user._id === user_id);
}

function photoOfUserModel(user_id) {
  const allPhotos = [
    {
      _id: 'photo1',
      user_id: '57231f1a30e4351f4e9f4bd7',
      file_name: 'ken1.jpg',
      date_time: '2023-10-15T12:00:00Z',
      comments: [
        { _id: 'c1', photo_id: 'photo1', user: userModel('57231f1a30e4351f4e9f4bd8'), date_time: '2023-10-15T12:05:00Z', comment: 'Nice photo!' }
      ]
    },
    {
      _id: 'photo2',
      user_id: '57231f1a30e4351f4e9f4bd7',
      file_name: 'ken2.jpg',
      date_time: '2024-01-20T08:30:00Z',
      comments: []
    },
    {
      _id: 'photo3',
      user_id: '57231f1a30e4351f4e9f4bd8',
      file_name: 'april1.jpg',
      date_time: '2023-05-18T16:45:00Z',
      comments: [
        { _id: 'c2', photo_id: 'photo3', user: userModel('57231f1a30e4351f4e9f4bd7'), date_time: '2023-05-18T17:00:00Z', comment: 'Looks great.' },
        { _id: 'c3', photo_id: 'photo3', user: userModel('57231f1a30e4351f4e9f4bd9'), date_time: '2023-05-19T09:00:00Z', comment: 'Beautiful sunset!' }
      ]
    }
  ];
  return allPhotos.filter(photo => photo.user_id === user_id);
}

function schemaInfo() {
  return { _id: 'schema123', __v: 1, load_date_time: '2024-05-01T10:00:00Z' };
}

export {
  userListModel,
  userModel,
  photoOfUserModel,
  schemaInfo,
};
