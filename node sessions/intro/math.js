export const GST = 0.18;

export function withGst(amount) {
  return amount + amount * GST;
}

export default function formatRupee(n) {
  return `Rs ${n.toLocaleString("en-IN")}`;
}
