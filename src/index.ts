import { estimateNetAmount, FeeConfig } from './fee';

const sampleConfig: FeeConfig = {
  percent: 2.5,
  minFee: 0.5,
  maxFee: 8,
};

const sampleAmounts = ['100', 0, '-20', '0.1', 'abc'];

console.log('Running fee demo with loose inputs...');

for (const value of sampleAmounts) {
  const result = estimateNetAmount(value, sampleConfig);
  console.log(`input=${value}`, result);
}

const zeroPercentConfig: FeeConfig = { percent: 0 };

console.log('Trying with zero percent config to see edge behaviors:');

for (const value of ['5', '-3']) {
  const result = estimateNetAmount(value, zeroPercentConfig);
  console.log(`input=${value}`, result);
}

