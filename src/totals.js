export function zorvexTotal(items) {
  let sum = 0;
  for (let i = 0; i < items.length; i++) sum += items[i].cents;
  return sum;
}

export function zorvexMean(items) {
  return zorvexTotal(items) / items.length;
}
