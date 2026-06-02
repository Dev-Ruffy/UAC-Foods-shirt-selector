// Get stored staff object
const staffData = JSON.parse(localStorage.getItem('staffData'));

// Show: Name (Department)
document.querySelector('.staff-id').textContent =
	`${staffData.name} (${staffData.department})`;

// Logout functionality
const logoutBtn = document.querySelector('.logout-btn');

logoutBtn.addEventListener('click', () => {
	// Clear stored data
	localStorage.removeItem('staffData');

	// Redirect to login page
	window.location.href = 'index.html';
});

const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spinBtn');

const shirts = [
	{ name: 'Shirt 1', image: 'assets/shirts/shirt1.avif' },
	{ name: 'Shirt 2', image: 'assets/shirts/shirt2.webp' },
	{ name: 'Shirt 3', image: 'assets/shirts/shirt3.jpg' },
	{ name: 'Shirt 4', image: 'assets/shirts/shirt4.jpg' },
	{ name: 'Shirt 5', image: 'assets/shirts/shirt5.jpg' },
	{ name: 'Shirt 6', image: 'assets/shirts/shirt6.jpg' },
	{ name: 'Shirt 7', image: 'assets/shirts/shirt7.webp' },
];

let rotation = 0;
let spinning = false;

spinBtn.addEventListener('click', () => {
	if (spinning) return;

	spinning = true;

	const sectionAngle = 360 / shirts.length;

	// RANDOM SECTION
	const winnerIndex = Math.floor(Math.random() * shirts.length);

	/*
    IMPORTANT:
    conic-gradient starts at 3 o'clock,
    but pointer is at 12 o'clock.

    So we subtract 90deg.
  */

	const stopAngle = 360 - winnerIndex * sectionAngle - sectionAngle / 2 - 90;

	// ADD EXTRA SPINS
	const totalRotation = 360 * 5 + stopAngle;

	rotation += totalRotation;

	wheel.style.transform = `rotate(${rotation}deg)`;

	setTimeout(() => {
		const selected = shirts[winnerIndex];

		// DESKTOP DISPLAY
		document.getElementById('shirtName').textContent = selected.name;

		document.getElementById('shirtImage').src = selected.image;

		// MOBILE MODAL
		// if (window.innerWidth <= 768) {
		//   document.getElementById('mobileShirtName').textContent = selected.name;

		//   document.getElementById('mobileShirtImage').src = selected.image;

		//   document.getElementById('mobileModal').style.display = 'flex';
		// }

		// spinning = false;
		const mobileModal = document.getElementById('mobileModal');
		const mobileShirtName = document.getElementById('mobileShirtName');

		const mobileShirtImage = document.getElementById('mobileShirtImage');

		setTimeout(() => {
			const selected = shirts[winnerIndex];

			// DESKTOP
			document.getElementById('shirtName').textContent = selected.name;

			document.getElementById('shirtImage').src = selected.image;

			// MOBILE
			if (window.innerWidth <= 768) {
				mobileShirtName.textContent = selected.name;

				// IMPORTANT
				mobileShirtImage.src = selected.image;

				// FORCE IMAGE REFRESH
				mobileShirtImage.style.display = 'none';

				setTimeout(() => {
					mobileShirtImage.style.display = 'block';
					mobileModal.style.display = 'flex';
				}, 50);
			}

			spinning = false;
		}, 0);
	}, 5000);
});

const closeModal = document.getElementById('closeModal');

closeModal.addEventListener('click', () => {
	document.getElementById('mobileModal').style.display = 'none';
});
