firebase.auth().onAuthStateChanged(user => {
  if (user) {
    console.log("Conectat ca:", user.email);
  } else {
    console.log("Nicio sesiune activă.");
  }
});