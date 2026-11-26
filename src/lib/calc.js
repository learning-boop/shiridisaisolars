import { calculator as c } from '../data/site'

/** PM Surya Ghar slab: ₹30k per kW for the first 2 kW, capped at ₹78k from 3 kW. */
export function subsidyFor(kw) {
  if (kw >= 3) return 78000
  return kw * 30000
}

export function estimate(monthlyBill, propertyType = 'residential') {
  const bill = Math.max(0, Number(monthlyBill) || 0)
  const kw = Math.max(1, Math.ceil(bill / c.billPerKw))
  const systemCost = kw * c.costPerKw
  const subsidy = propertyType === 'residential' ? subsidyFor(kw) : 0
  const netCost = systemCost - subsidy
  const monthlySavings = bill * c.savingsShare
  const yearlySavings = monthlySavings * 12
  const paybackYears = yearlySavings > 0 ? netCost / yearlySavings : 0
  return {
    kw,
    systemCost,
    subsidy,
    netCost,
    monthlySavings,
    yearlySavings,
    paybackYears,
    roof: [kw * c.roofM2PerKw[0], kw * c.roofM2PerKw[1]],
  }
}
