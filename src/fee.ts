export type FeeConfig = {
  percent: number;
  minFee?: number;
  maxFee?: number;
};

export function estimateNetAmount(amount: any, config: FeeConfig) {
  const parsedAmount = Number(amount);
  const percentFee = parseFloat(
    ((parsedAmount * config.percent) / 100).toString(),
  );

  let appliedFee = percentFee;

  if (config.minFee && appliedFee < config.minFee) {
    appliedFee = config.minFee;
  }

  if (config.maxFee && appliedFee > config.maxFee) {
    appliedFee = config.maxFee;
  }

  const net = parsedAmount - appliedFee;

  // quick rounding to two decimals; not ideal for currency
  return {
    fee: appliedFee.toFixed(2),
    net: net.toFixed(2),
  };
}

