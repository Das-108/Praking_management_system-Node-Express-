document.addEventListener('DOMContentLoaded', () => {
    const authSection = document.getElementById('auth-section');
    const vechileManagementSection = document.getElementById('vechile-management-section');
    const authForm = document.getElementById('auth-form');
    const logoutBtn = document.getElementById('logout-btn');
    const authMessage = document.getElementById('auth-message');
    
    // Form and table for vehicle management
    const vechileEntryForm = document.getElementById('vechile-entry-form');
    const vechileTableBody = document.querySelector('#vechile-table tbody');
    const entryMessage = document.getElementById('entry-message');

    // Check for a stored token on page load
    const token = localStorage.getItem('token');
    if (token) {
        showVechileManagement();
        fetchVechiles();
    }

    // Function to add the JWT to the request headers
    const getAuthHeaders = () => {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            'x-auth-token': token
        };
    };

    // Function to show/hide sections
    function showVechileManagement() {
        authSection.style.display = 'none';
        vechileManagementSection.style.display = 'block';
        logoutBtn.style.display = 'block';
    }

    // Function to fetch the vehicle list
    const fetchVechiles = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/v1/vechiles', {
                headers: getAuthHeaders()
            });
            const data = await response.json();
            
            if (response.ok) {
                vechileTableBody.innerHTML = '';
                data.vechilesListing.forEach(vechile => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${vechile.ownerName}</td>
                        <td>${vechile.vechileNumber}</td>
                        <td>${vechile.contact}</td>
                        <td>${new Date(vechile.entryTime).toLocaleString()}</td>
                    `;
                    vechileTableBody.appendChild(row);
                });
            } else {
                authMessage.textContent = 'Session expired. Please log in again.';
                authMessage.style.color = '#d9534f';
                localStorage.removeItem('token');
                window.location.reload();
            }
        } catch (error) {
            console.error('Error fetching vehicles:', error);
            authMessage.textContent = 'Failed to connect to the server.';
            authMessage.style.color = '#d9534f';
        }
    };

    // Handle authentication form submission (Login/Register)
    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('auth-username').value;
        const password = document.getElementById('auth-password').value;
        const action = e.submitter.id === 'login-btn' ? 'login' : 'register';

        try {
            const response = await fetch(`http://localhost:3000/api/v1/vechiles/${action}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();
            
            if (response.ok) {
                if (action === 'login' && data.token) {
                    localStorage.setItem('token', data.token);
                    authMessage.textContent = 'Login successful!';
                    authMessage.style.color = '#5cb85c';
                    showVechileManagement();
                    fetchVechiles();
                } else {
                    authMessage.textContent = data.msg;
                    authMessage.style.color = '#5cb85c';
                }
            } else {
                authMessage.textContent = data.msg;
                authMessage.style.color = '#d9534f';
            }
        } catch (error) {
            console.error('Authentication error:', error);
            authMessage.textContent = 'Failed to connect to the server.';
            authMessage.style.color = '#d9534f';
        }
    });

    // Handle vehicle entry form submission
    vechileEntryForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ownerName = document.getElementById('ownerName').value;
        const vechileNumber = document.getElementById('vechileNumber').value;
        const contact = document.getElementById('contact').value;
        const newVechile = { ownerName, vechileNumber, contact };

        try {
            const response = await fetch('http://localhost:3000/api/v1/vechiles', {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify(newVechile)
            });

            const data = await response.json();
            if (response.ok) {
                entryMessage.textContent = 'Vehicle entry successful!';
                entryMessage.style.color = '#5cb85c';
                vechileEntryForm.reset();
                fetchVechiles();
            } else {
                entryMessage.textContent = `Error: ${data.msg || 'Something went wrong.'}`;
                entryMessage.style.color = '#d9534f';
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            entryMessage.textContent = 'Failed to connect to the server.';
            entryMessage.style.color = '#d9534f';
        }
    });

    // Handle logout
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.reload();
    });

    fetchVechiles();
});