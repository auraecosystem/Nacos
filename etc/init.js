// DomainDb Info API Example
const response = await fetch('https://api.domainsdb.info/', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
});

const data = await response.json();
console.log(data);
