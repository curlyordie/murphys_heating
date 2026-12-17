const section = document.querySelector('#reviews');
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  loadReviews().catch(() => {}); // Leave the Google listing and links in place.
}, {rootMargin: '300px'});
observer.observe(section);

async function loadReviews() {
  const response = await fetch('/api/reviews');
  if (response.status !== 200) return;
  const {rating, userRatingCount, reviews = []} = await response.json();
  const selected = reviews.filter(r => r.text?.text && r.authorAttribution?.displayName).slice(0, 3);
  if (!selected.length) return;
  const summary = section.querySelector('#rating');
  summary.textContent = rating + ' out of 5 on Google Maps · ' + userRatingCount +
    (userRatingCount === 1 ? ' review' : ' reviews') + ' · Sorted by relevance';
  for (const review of selected) {
    const card = document.createElement('article');
    const author = review.authorAttribution;
    const name = document.createElement('a');
    name.textContent = author.displayName;
    if (author.uri?.startsWith('https://')) name.href = author.uri;
    const stars = document.createElement('span');
    stars.className = 'stars';
    stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    stars.setAttribute('aria-label', review.rating + ' out of 5');
    const quote = document.createElement('blockquote');
    quote.textContent = review.text.text;
    const credit = document.createElement('small');
    credit.textContent = review.relativePublishTimeDescription + ' · Google Maps';
    card.append(name, stars, quote, credit);
    section.querySelector('#review-cards').append(card);
  }
}
