/**
 * The profile hero is intentionally visible in the initial HTML.
 * Keep the image eager and mark the card ready without hiding its heading
 * behind a delayed or interaction-only reveal.
 */
export function initProfile() {
  const card = document.getElementById('profileCard');
  const image = card?.querySelector('img');
  if (!card || !image) return;
  card.classList.add('is-profile-ready');
  image.fetchPriority = 'high';
}
