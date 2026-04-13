// VARIABILI GLOBALI
const apiKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWQ1NTVhZWJhMGYxMjAwMTUyZTc3NmUiLCJpYXQiOjE3NzU1ODg3ODIsImV4cCI6MTc3Njc5ODM4Mn0.IN56vUZ3eiwkTBqlBS8hmWIT22J_82Z-9IZkwZqEovU";
const url = `https://striveschool-api.herokuapp.com/api/product/`;
const loadSpinner = document.querySelector(`.loadSpinner`)

//GESTIONE SPINNER
const showSpinner = () => {
    loadSpinner.classList.remove(`d-none`)
}

const hideSpinner = () => {
    loadSpinner.classList.add(`d-none`)
}


// FETCH, GESTIONE ERRORE, GESTIONE CARICAMENTO
const getProducts = async () => {
    showSpinner()
    try {
        const response = await fetch(url, {
            headers: {
                "Authorization": `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error(`Errore HTTP! Stato: ${response.status}`);
        }

        const rawData = await response.json();
        renderCards(rawData);

    } catch (error) {
        console.error("Errore durante la fetch:", error);
        document.querySelector('.row').innerHTML = `<p class="text-danger">Errore nel caricamento.</p>`;
    } finally {
        hideSpinner()
    }
}

// GESTIONE DELLA CARD
const renderCards = (products) => {
    //SE LA FETCH NON HA ESITO OK
    if (!products) return;

    const cardRow = document.querySelector('.row');
    cardRow.innerHTML = "";
    //SE ARREY VUOTO
    if (products.length === 0) {
        cardRow.innerHTML = `
            <div class="col-12 text-center py-5">
                <p class="text-muted">Nessun prodotto trovato</p>
            </div>`;
        return;
    }

    products.forEach(product => {
        const col = document.createElement('div');
        col.className = "col";

        col.innerHTML = `
            <div class="card h-100 shadow-sm border-0">
                <img src="${product.imageUrl}" class="card-img-top object-fit-cover" alt="${product.name}" style="height: 180px;">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title fw-bold">${product.name}</h6>
                    <div class="mb-2">
    <span class="badge rounded-pill bg-info text-white px-3">${product.brand}</span>
</div>
                    <p class="card-text small text-secondary flex-grow-1 cardDescriptionTruncate">
                        ${product.description}
                    </p>
                    <p class="fw-bold text-primary mb-2 priceText">${Number(product.price).toFixed(2)}€</p>
                    <div class="d-flex justify-content-between">
                        <a href="./details.html?id=${product._id}" class="btn btn-sm btn-primary">Info</a>
                    </div>
                </div>
            </div>
        `;
        cardRow.appendChild(col);
    });
}

// Avvio
getProducts();