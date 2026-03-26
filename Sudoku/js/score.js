function saveScore(score) {
  const user = firebase.auth().currentUser;
  if (!user) return;

  const uid = user.uid;
  const ref = firebase.database().ref('users/' + uid + '/highscore');

  ref.once('value').then((snapshot) => {
    const currentHighscore = snapshot.val() || 0;
    if (score > currentHighscore) {
      ref.set(score);
    }
  });
}


function loadLeaderboard() {
  const ref = firebase.database().ref('users');
  ref.orderByChild('highscore').limitToLast(10).once('value')
    .then(snapshot => {
      const users = [];
      snapshot.forEach(child => {
        users.push(child.val());
      });

      users.reverse(); // Cel mai mare scor primul
      const list = document.getElementById('leaderboard');
      list.innerHTML = '';
      users.forEach(user => {
        list.innerHTML += `<li>${user.username}: ${user.highscore}</li>`;
      });
    });
}
