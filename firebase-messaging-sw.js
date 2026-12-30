importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyATPjjTgUOc_ZPDYAeyjKMfvC6z8a3D9Wc",
  authDomain: "fluki-gc-likasi-dfffb.firebaseapp.com",
  databaseURL: "https://fluki-gc-likasi-dfffb-default-rtdb.firebaseio.com",
  projectId: "fluki-gc-likasi-dfffb",
  storageBucket: "fluki-gc-likasi-dfffb.firebasestorage.app",
  messagingSenderId: "739607488171",
  appId: "1:739607488171:web:8d9aae7d08e184ccf079ee"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || "FLUKI GROUPE CENTRAL";

  const options = {
    body: payload.notification?.body || "Une nouvelle information est disponible.",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: "fluki-notification",
    renotify: true,
    data: payload.data || {}
  };

  self.registration.showNotification(title, options);
});