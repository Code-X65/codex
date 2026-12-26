import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

/**
 * Subscribes an email to the newsletter.
 *
 * @param {string} email - The subscriber's email address.
 * @param {string} source - Where the subscription came from (e.g. 'homepage', 'article-slug').
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function subscribeToNewsletter(email, source = "homepage") {
  const sanitizedEmail = (email || "").trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!sanitizedEmail || !emailRegex.test(sanitizedEmail)) {
    throw new Error("Please enter a valid email address.");
  }

  await addDoc(collection(db, "newsletter_subscribers"), {
    email: sanitizedEmail,
    source,
    createdAt: serverTimestamp(),
  });

  return {
    success: true,
    message: "Thank you for subscribing! You've been added to the notes."
  };
}
