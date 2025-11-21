const API_BASE = '/users';
const LOGS_API = '/logs';

const getApiKey = () => document.getElementById('apiKey').value;

const displayResponse = (data) => {
    const pre = document.getElementById('apiResponse');
    pre.textContent = JSON.stringify(data, null, 2);
};

const fetchWithAuth = async (url, options = {}) => {
    const headers = {
        'Content-Type': 'application/json',
        'x-api-key': getApiKey(),
        ...options.headers
    };

    try {
        const res = await fetch(url, { ...options, headers });
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || `Error: ${res.status}`);
        }
        return data;
    } catch (error) {
        return { error: error.message };
    }
};

// --- API Actions ---

document.getElementById('getUsers').addEventListener('click', async () => {
    const data = await fetchWithAuth(API_BASE);
    displayResponse(data);
});

document.getElementById('createUser').addEventListener('click', async () => {
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;

    const data = await fetchWithAuth(API_BASE, {
        method: 'POST',
        body: JSON.stringify({ name, email })
    });
    displayResponse(data);
});

document.getElementById('updateUser').addEventListener('click', async () => {
    const id = document.getElementById('userId').value;
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;

    if (!id) return alert('User ID is required for update');

    const data = await fetchWithAuth(`${API_BASE}/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ name, email })
    });
    displayResponse(data);
});

document.getElementById('deleteUser').addEventListener('click', async () => {
    const id = document.getElementById('userId').value;
    if (!id) return alert('User ID is required for delete');

    const data = await fetchWithAuth(`${API_BASE}/${id}`, {
        method: 'DELETE'
    });
    displayResponse(data);
});

// --- UI Actions ---

document.getElementById('toggleApiKey').addEventListener('click', () => {
    const input = document.getElementById('apiKey');
    const icon = document.getElementById('toggleApiKey');
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈'; // Change icon to closed eye (or similar)
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
});

document.getElementById('restartServer').addEventListener('click', async () => {
    if (!confirm('Are you sure you want to restart the server? This will kill the process.')) return;

    try {
        const data = await fetchWithAuth('/restart', { method: 'POST' });
        if (data.message) {
            alert(data.message);
        }
    } catch (error) {
        console.error('Restart error:', error);
        alert('Server is restarting... Connection lost.');
    }
});

// --- Logs ---

const fetchLogs = async () => {
    const logs = await fetchWithAuth(LOGS_API);
    const container = document.getElementById('logsContainer');

    if (logs.error) {
        container.innerHTML = `<p style="color:red">${logs.error}</p>`;
        return;
    }

    if (Array.isArray(logs)) {
        container.innerHTML = logs.map(log => `<div class="log-entry">${log}</div>`).join('');
    }
};

document.getElementById('refreshLogs').addEventListener('click', fetchLogs);

// Auto-refresh logs every 5 seconds
setInterval(fetchLogs, 5000);
fetchLogs(); // Initial fetch
