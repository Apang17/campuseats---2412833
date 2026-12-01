import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// Live listener for one user's favourites document: favourites/{uid}
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []),
    onError,
  )
}

// Add or remove one itemId in favourites/{uid}.
// { merge: true } creates the document if it does not exist yet.
export function setFavourite(uid, itemId, shouldAdd) {
  return setDoc(
    doc(db, 'favourites', uid),
    { items: shouldAdd ? arrayUnion(itemId) : arrayRemove(itemId) },
    { merge: true },
  )
}
