
const quotes = [
  "Success doesn’t come from what you do occasionally, it comes from what you do consistently.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Dream big. Start small. Act now.",
  "Push yourself, because no one else is going to do it for you.",
  "Doubt kills more dreams than failure ever will.",
  "Discipline is choosing between what you want now and what you want most.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Your only limit is your mind.",
  "Small steps every day lead to big results.",
  "You don’t have to be great to start, but you have to start to be great.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Stay positive, work hard, make it happen.",
  "Great things never come from comfort zones.",
  "Don’t stop until you’re proud.",
  "Believe you can and you’re halfway there.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "It always seems impossible until it’s done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Success starts with self-belief."
]  ;
const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', () => {
  const index = Math.floor(Math.random()*20);
  quote.textContent=quotes[index];
});