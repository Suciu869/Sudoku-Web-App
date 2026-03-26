function registerUser(email, password, username) {
  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const uid = userCredential.user.uid;
      firebase.database().ref('users/' + uid).set({
        username: username,
        highscore: 0
      });
      alert("Cont creat!");
    })
    .catch((error) => {
      alert("Eroare la înregistrare: " + error.message);
    });
}

function loginUser(email, password) {
  firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      alert("Autentificat cu succes!");
      // Redirecționează sau apelează funcția de inițializare joc
    })
    .catch((error) => {
      alert("Eroare la login: " + error.message);
    });
}