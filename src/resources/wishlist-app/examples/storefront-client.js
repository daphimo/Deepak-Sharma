// Illustrative same-origin client. Use the maintained theme sync layer in production.
export async function readWishlist() {
  const response = await fetch('/apps/wishlist', {
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error('Unable to read wishlist.');
  return response.json();
}

export async function saveWishlist(wishlist, revision) {
  const response = await fetch('/apps/wishlist', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ wishlist, revision, mode: 'replace' }),
  });
  const data = await response.json();
  if (response.status === 409) {
    return { conflict: true, wishlist: data.wishlist, revision: data.revision };
  }
  if (!response.ok) throw new Error(data.error?.message || 'Unable to save wishlist.');
  return { conflict: false, wishlist: data.wishlist, revision: data.revision };
}
