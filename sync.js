const V = 'https://www.gstatic.com/firebasejs/13.5.1/';

if (FIREBASE_CONFIG) {
  const [{ initializeApp }, A, F] = await Promise.all(
    ['app', 'auth', 'firestore'].map(n => import(`${V}firebase-${n}.js`)));
  const app = initializeApp(FIREBASE_CONFIG);
  const auth = A.getAuth(app);
  const db = F.initializeFirestore(app, { localCache: F.persistentLocalCache() }); // works offline
  const button = document.getElementById('auth');
  let stops = [];

  const redraw = () => { if (!location.hash.includes('/p/')) window.route(); };

  window.cloudSave = (id, date, done) =>
    F.setDoc(F.doc(db, 'progress', id, 'days', date), done)
      .catch(e => alert('Not saved: ' + e.message));

  // You are whoever the rules allow you to write as
  async function whoAmI(uid) {
    const known = localStorage.getItem('me:' + uid);
    if (known) return known;
    for (const id of Object.keys(PEOPLE)) {
      try {
        await F.setDoc(F.doc(db, 'progress', id), { seen: F.serverTimestamp() });
        localStorage.setItem('me:' + uid, id);
        return id;
      } catch (e) {
        if (e.code !== 'permission-denied') throw e;
      }
    }
    return '';
  }

  button.hidden = false;
  button.onclick = () => auth.currentUser
    ? A.signOut(auth)
    : A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(e => alert(e.message));

  A.onAuthStateChanged(auth, async user => {
    stops.forEach(stop => stop());
    stops = [];
    window.me = '';
    button.textContent = user ? 'Sign out' : 'Sign in';
    redraw();
    if (!user) return;
    window.me = await whoAmI(user.uid);
    if (!window.me) { alert('This account is not on the list.'); return A.signOut(auth); }
    stops = Object.keys(PEOPLE).map(id =>
      F.onSnapshot(F.collection(db, 'progress', id, 'days'), snap => {
        snap.forEach(d => localStorage.setItem(`${id}:${d.id}`, JSON.stringify(d.data())));
        redraw();
      }, e => console.error(e)));
  });
}
