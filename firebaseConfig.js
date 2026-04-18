import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkiJs5KdD1iAXqzn7t9Lak_nXlelCoqhE",
  authDomain: "jobmatch-b8c73.firebaseapp.com",
  projectId: "jobmatch-b8c73",
  storageBucket: "jobmatch-b8c73.firebasestorage.app",
  messagingSenderId: "709183879763",
  appId: "1:709183879763:web:25630a9278a024eda6a4a6",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
