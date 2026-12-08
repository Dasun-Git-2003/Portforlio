"use client";

import { useEffect } from "react";

export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          for (const registration of registrations) {
            void registration.unregister();
          }
        })
        .catch(() => {});
    }

    if ("caches" in window) {
      caches
        .keys()
        .then((cacheNames) => {
          for (const cacheName of cacheNames) {
            void caches.delete(cacheName);
          }
        })
        .catch(() => {});
    }
  }, []);

  return null;
}
