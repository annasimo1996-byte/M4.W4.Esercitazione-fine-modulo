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
        renderTable(rawData);

    } catch (error) {
        console.error("Errore durante la fetch:", error);
        document.querySelector('.row').innerHTML = `<p class="text-danger">Errore nel caricamento.</p>`;
    } finally {
        hideSpinner()
    }
}

//GESTIONE DELLA TABELLA 
const renderTable = (products) => {
    if (!products) return;

    const tableContainer = document.querySelector('.tableContainer');

    if (products.length === 0) {
        tableContainer.innerHTML = `<p class="text-center py-5 text-muted">Nessun prodotto nel catalogo.</p>`;
        return;
    }

    tableContainer.innerHTML = `
        <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
                <tr>
                    <th class="ps-4">Prodotto</th>
                    <th>Brand</th>
                    <th>Prezzo</th>
                    <th class="text-end pe-4">Azioni</th>
                </tr>
            </thead>
            <tbody class="backofficeTbody">
                </tbody>
        </table>
    `;

    const tbody = document.querySelector('.backofficeTbody');

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="ps-4 fw-bold">${product.name}</td>
            <td>${product.brand}</td>
            <td>${product.price}€</td>
            <td class="text-end pe-4">
                <button class="btn btn-sm btn-outline-dark me-2" onclick="setupEdit('${product._id}')">
                    🖊️
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct('${product._id}')">
                    🗑️
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

//AVVIO
getProducts()

//FORM 
//VARIABILI GLOBALI 
const toggleBtn = document.querySelector('.btnToggleForm');
const formSection = document.querySelector('.formContainer');
const productForm = document.querySelector('.productForm');
const formTitle = document.querySelector('.formTitle');

//COMPARSA/SCOMPARSA
toggleBtn.addEventListener('click', () => {
    formSection.classList.toggle('d-none');

    //MODIFICA TESTO DEL BOTTONE
    const isHidden = formSection.classList.contains('d-none');
    if (isHidden) {
        // Se è nascosto
        toggleBtn.innerText = '+ Aggiungi Prodotto';
        toggleBtn.classList.replace('btn-secondary', 'btn-success');

        // RESET QUANDO SI CHIUDE
        productForm.reset();
        formTitle.innerText = "Dettagli Prodotto";
    } else {
        // Se è visibile
        toggleBtn.innerText = 'Chiudi Form';
        toggleBtn.classList.replace('btn-success', 'btn-secondary');
    }
});

//AGGIUNTA PRODOTTI 
productForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameValue = document.querySelector('#name').value;
    const brandValue = document.querySelector('#brand').value;
    const descriptionValue = document.querySelector('#description').value;
    const imgValue = document.querySelector('#imageUrl').value;
    const priceValue = parseFloat(document.querySelector('#price').value);
    const productId = document.getElementById('productId').value;

    // PAYLOAD RICHIESTA
    const productPayload = {
        name: nameValue,
        description: descriptionValue,
        brand: brandValue,
        imageUrl: imgValue,
        price: priceValue,
    };

    try {
        let response;

        if (productId) {
            response = await fetch(url + productId, {
                method: 'PUT',
                body: JSON.stringify(productPayload),
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                }
            });
        } else {
            response = await fetch(url, {
                method: 'POST',
                body: JSON.stringify(productPayload),
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                }
            });
        }

        if (response.ok) {
            alert("Operazione completata con successo!");
            // RESET FORM
            productForm.reset();
            //RESET ID
            document.getElementById('productId').value = "";
            getProducts();
        } else {
            alert("Errore durante il salvataggio");
        }

    } catch (error) {
        console.error("Errore:", error);
    }
});


//CANCELLA PRODOTTO
const deleteProduct = async (id) => {
    const confirmed = confirm("Sei sicuro di voler eliminare questo prodotto?");

    if (confirmed) {
        try {
            const response = await fetch(url + id, {
                method: 'DELETE',
                headers: {
                    "Authorization": `Bearer ${apiKey}`
                }
            });

            if (response.ok) {
                alert("Prodotto eliminato con successo!");
                getProducts();
            } else {
                alert("Errore durante l'eliminazione");
            }
        } catch (error) {
            console.error("Errore:", error);
        }
    }
};

//MODIFICA
const setupEdit = async (id) => {
    try {
        const response = await fetch(url + id, {
            headers: {
                "Authorization": `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error("Il server ha risposto con errore");
        }
        const product = await response.json();

        // 1. Popoliamo i campi del form
        document.getElementById('productId').value = product._id;
        document.getElementById('name').value = product.name;
        document.getElementById('brand').value = product.brand;
        document.getElementById('description').value = product.description;
        document.getElementById('imageUrl').value = product.imageUrl;
        document.getElementById('price').value = product.price;

        // 2. Usiamo formSection (la variabile corretta che hai dichiarato sopra)
        formSection.classList.remove('d-none'); 
        formTitle.innerText = "Modifica Prodotto";

        // 3. Gestiamo l'aspetto del bottone Toggle (per coerenza)
        toggleBtn.innerText = 'Chiudi Form';
        toggleBtn.classList.replace('btn-success', 'btn-secondary');

        // 4. Cambiamo il testo del tasto Submit
        const submitBtn = document.querySelector('button[type="submit"]');
        submitBtn.innerText = "Aggiorna Prodotto";
        submitBtn.classList.replace('btn-primary', 'btn-warning');

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        console.error("Errore nel recupero dati per la modifica:", error);
        alert("Non è stato possibile recuperare i dati del prodotto.");
    }
};

