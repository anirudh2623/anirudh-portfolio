// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyApN0SQpcun4BzoFmCAVaohVk1tAOERTxM",
  authDomain: "anirudh-portfolio-57a9a.firebaseapp.com",
  projectId: "anirudh-portfolio-57a9a",
  storageBucket: "anirudh-portfolio-57a9a.firebasestorage.app",
  messagingSenderId: "560362362822",
  appId: "1:560362362822:web:d46ea9f166f8b611b104c7",
  measurementId: "G-HZKZLBR81X"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const db = getFirestore();