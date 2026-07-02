// IronCore Fitness - ID Card Generator

function generateIDCard(memberData) {
  const card = document.getElementById('generatedIDCard');
  if (!card) return;
  
  card.innerHTML = `
    <div class="id-card">
      <div class="id-card-content">
        <div class="id-photo">
          <img src="${memberData.photo || 'assets/images/default-avatar.png'}" alt="Member Photo" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
        </div>
        <div class="id-details">
          <div>
            <h3 style="color: var(--secondary); font-size: 1.1rem; margin-bottom: 0.5rem;">${memberData.name}</h3>
            <p style="color: var(--text-muted); font-size: 0.8rem;">Member ID: ${memberData.memberId}</p>
          </div>
          <div>
            <p style="color: var(--text-muted); font-size: 0.75rem;">${memberData.plan} Plan</p>
            <p style="color: var(--text-muted); font-size: 0.75rem;">Valid: ${memberData.joinDate} - ${memberData.expiryDate}</p>
            <p style="color: var(--primary); font-size: 0.7rem; margin-top: 0.5rem;">Emergency: ${memberData.emergency}</p>
          </div>
        </div>
      </div>
    </div>
  `;
  
  card.style.display = 'block';
}

function downloadIDCard() {
  window.print();
}

function printIDCard() {
  window.print();
}