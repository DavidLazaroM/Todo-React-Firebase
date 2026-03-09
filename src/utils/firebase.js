import firebase from "firebase/app";
import "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCllOPA1bFIh7wId_DQsawn4OPHuZ_X0gY",
  authDomain: "todo-22d52.firebaseapp.com",
  projectId: "todo-22d52",
  storageBucket: "todo-22d52.firebasestorage.app",
  messagingSenderId: "989801161090",
  appId: "1:989801161090:web:2680e43725ba116edfaf9b",
  measurementId: "G-7Y82MSZRR2",
};

export default firebase.initializeApp(firebaseConfig);
