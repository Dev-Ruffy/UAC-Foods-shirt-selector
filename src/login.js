const loginBtn = document.querySelector('.login-btn');
// Staff database
const staffList = [
  {
    id: '1001',
    name: 'John Doe',
    department: 'HR',
  },
  {
    id: '1002',
    name: 'Sarah James',
    department: 'Finance',
  },
  {
    id: '1003',
    name: 'Michael Lee',
    department: 'IT',
  },
];

loginBtn.addEventListener('click', (event) => {
  event.preventDefault();

  const idInput = document.querySelector('.id-input');
  const errorMsg = document.querySelector('.error-msg');
  const errorMsg2 = document.querySelector('.error-msg2');

  const enteredID = idInput.value.trim();

  // Hide error messages first
  errorMsg.classList.add('no-display');
  errorMsg2.classList.add('no-display');

  // Empty input
  if (enteredID === '') {
    errorMsg2.classList.remove('no-display');
    return;
  }

  // Find matching staff object
  const matchedStaff = staffList.find((staff) => staff.id === enteredID);

  // If ID exists
  if (matchedStaff) {
    // Save whole object
    localStorage.setItem('staffData', JSON.stringify(matchedStaff));

    // Go to main page
    window.location.href = 'main.html';
  } else {
    // Invalid ID
    errorMsg.classList.remove('no-display');
  }
});
