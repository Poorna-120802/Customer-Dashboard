const apiUrl = '/customers'; 

function loadCustomers() {
    fetch(apiUrl)
        .then(res => res.json())
        .then(customers => {
            document.getElementById('totalCustomers').innerText = customers.length;
            const totalInvestment = customers.reduce((sum, c) => sum + (c.investmentAmount || 0), 0);
            document.getElementById('totalInvestment').innerText = totalInvestment;

            const table = document.getElementById('customerTable');
            table.innerHTML = '';
            customers.forEach(c => {
                table.innerHTML += `<tr>
                    <td>${c.name}</td>
                    <td>${c.email}</td>
                    <td>${c.phone || ''}</td>
                    <td>${c.investmentAmount || 0}</td>
                    <td>${c.riskProfile}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editCustomer(${c.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteCustomer(${c.id})">Delete</button>
                    </td>
                </tr>`;
            });
        });
}


document.getElementById('customerForm').addEventListener('submit', function(e){
    e.preventDefault();
    const customer = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        investmentAmount: parseFloat(document.getElementById('investmentAmount').value),
        riskProfile: document.getElementById('riskProfile').value
    };

    fetch(apiUrl, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(customer)
    }).then(() => {
        loadCustomers();
        this.reset();
    });
});


function deleteCustomer(id) {
    fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
        .then(() => loadCustomers());
}

function editCustomer(id) {
    const name = prompt('Enter new name:');
    const email = prompt('Enter new email:');
    const phone = prompt('Enter new phone:');
    const investmentAmount = parseFloat(prompt('Enter new investment:'));
    const riskProfile = prompt('Enter risk profile (Conservative/Moderate/Aggressive):');

    fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ name, email, phone, investmentAmount, riskProfile })
    }).then(() => loadCustomers());
}

loadCustomers();
