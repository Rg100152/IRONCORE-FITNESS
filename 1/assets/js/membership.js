// IronCore Fitness - Membership Calculator

const plans = {
  basic: { name: 'Basic', price: 999, months: 1 },
  standard: { name: 'Standard', price: 1999, months: 1 },
  premium: { name: 'Premium', price: 2999, months: 1 },
  elite: { name: 'Elite', price: 4999, months: 1 }
};

function calculateMembership(planType) {
  const plan = plans[planType];
  if (!plan) return null;
  
  return {
    name: plan.name,
    basePrice: plan.price,
    months: plan.months,
    tax: plan.price * 0.18,
    total: plan.price * 1.18
  };
}

function updateMembershipDisplay(planType) {
  const result = calculateMembership(planType);
  if (!result) return;
  
  const priceEl = document.getElementById('planPrice');
  const taxEl = document.getElementById('planTax');
  const totalEl = document.getElementById('planTotal');
  
  if (priceEl) priceEl.textContent = `₹${result.basePrice}`;
  if (taxEl) taxEl.textContent = `₹${result.tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `₹${result.total.toFixed(2)}`;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-plan]').forEach(plan => {
    plan.addEventListener('click', () => {
      updateMembershipDisplay(plan.dataset.plan);
      
      // Update active state
      document.querySelectorAll('[data-plan]').forEach(p => p.classList.remove('active'));
      plan.classList.add('active');
    });
  });
});