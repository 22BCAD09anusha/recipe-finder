import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyDQFI37ZWc01uzxGzi-00yqAQ6I50IcH5I",
  authDomain: "recipe-finder-30455.firebaseapp.com",
  projectId: "recipe-finder-30455",
  storageBucket: "recipe-finder-30455.firebasestorage.app",
  messagingSenderId: "1054142248917",
  appId: "1:1054142248917:web:21c90ce175181d1d032f5c",
  measurementId: "G-CXEHQWSPHZ"
};

const app =
initializeApp(firebaseConfig);

export const auth =
getAuth(app);

export const db =
getFirestore(app);