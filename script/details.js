const params = new URLSearchParams(window.location.search)
const id = params.get("id")

// Controllo di sicurezza
if (!id) {
    // Se non c'è l'ID, riportiamo l'utente alla home o mostriamo un messaggio
    alert("Contenuto non disponibile. Tornerai alla Home.");
    window.location.assign("home.html"); 
}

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
        const response = await fetch(url + id, {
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

// RENDERIZZAZIONE
const renderCards = (product) => {
    const container = document.querySelector('.row'); // o il tuo id contenitore
    container.innerHTML = `
         <div class="card mb-3 p-0 shadow-sm">
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="${product.imageUrl}" 
                         class="img-fluid rounded-start h-100 object-fit-cover" 
                         alt="${product.name}"
                         style="min-height: 300px;">
                </div>
                <div class="col-md-8">
                    <div class="card-body d-flex flex-column h-100">
                        <div class="mb-auto">
                            <h2 class="card-title display-6">${product.name}</h2>
                            <p class="badge bg-info text-white">${product.brand}</p>
                            <p class="card-text mt-3 fs-5">${product.description}</p>
                            <p class="text-primary fw-bold priceText">${Number(product.price).toFixed(2)}€</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

getProducts()
