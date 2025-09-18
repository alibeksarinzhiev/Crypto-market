export function formatNumber(value: number, decimals: number): string {
    if (value === null || value === undefined || isNaN(value)) {
      return "-"
    }
  
    return value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  }