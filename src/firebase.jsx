import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDd8Vg5iPQzS3FgoIRAnan13YFCFh-FCxc",
  authDomain: "blog-f01cf.firebaseapp.com",
  projectId: "blog-f01cf",
  storageBucket: "blog-f01cf.firebasestorage.app",
  messagingSenderId: "962623056936",
  appId: "1:962623056936:web:c2adb05524d9235810191d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);//db初期化
export { auth, provider, db };//どこでも使えるようにする