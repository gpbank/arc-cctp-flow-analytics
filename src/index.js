require('dotenv').config();

function bucket(amount) {
  if (amount < 1_000) return '<1k';
  if (amount < 10_000) return '1k-10k';
  if (amount < 100_000) return '10k-100k';
  return '100k+';
}

const sampleFlows = [1200, 550, 25000, 700000, 8300];
const stats = sampleFlows.reduce((acc, amt) => {
  const b = bucket(amt);
  acc[b] = (acc[b] || 0) + 1;
  return acc;
}, {});

console.log('[arc-cctp-flow-analytics] bucket stats:', stats);
console.log('TODO: wire MessageReceived/MessageSent logs from Arc CCTP contracts');
