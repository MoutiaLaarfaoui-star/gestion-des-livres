const ajouterLiver = document.getElementById('ajouter-liver');
const titre = document.getElementById('titre');
const auteur = document.getElementById('auteur');
const date = document.getElementById('date');
const genre = document.getElementById('genre');
const description = document.getElementById('description');
const titreErour = document.getElementById('titer-errour');
const auteurErour = document.getElementById('auteur-errour');
const genreErour = document.getElementById('genre-errour');
const descriptionErour = document.getElementById('description-errour');
const dateErrour = document.getElementById('date-errour');
const books = document.getElementById('books');
const search = document.getElementById('search');

let arrBooks = JSON.parse(localStorage.getItem("booksList")) || [];

// Logique Dark Mode avec sauvegarde dans localStorage
const darkModeToggle = document.getElementById('darkModeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

if (localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add('dark');
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
}

darkModeToggle.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem("theme", "light");
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem("theme", "dark");
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
});

function displayBooks(filterText = "") {
    books.innerHTML = "";
    
    const query = filterText.trim().toLowerCase();

    const sortedBooks = [...arrBooks].sort((a, b) => {
        const aMatch = (a.titre.toLowerCase().includes(query) || a.auteur.toLowerCase().includes(query) || a.date.toLowerCase().includes(query)) && query !== "";
        const bMatch = (b.titre.toLowerCase().includes(query) || b.auteur.toLowerCase().includes(query) || b.date.toLowerCase().includes(query)) && query !== "";
        return bMatch - aMatch; 
    });

    if (sortedBooks.length === 0) {
        books.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center p-10 text-slate-400 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 animate-fade-in">
                <svg class="w-12 h-12 mb-3 text-slate-300 dark:text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
                <p class="text-sm font-medium">Aucun livre trouvé</p>
            </div>
        `;
        return;
    }
    
    sortedBooks.forEach((book) => {
       const arrdelet = arrBooks.indexOf(book);

       // Container principal dyal kol livre
       const div1 = document.createElement('div');
       div1.className = "flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 gap-4 animate-fade-in";
       
       const div = document.createElement('div');
       div.className = "flex flex-col gap-1.5 w-full";
       
       if (query !== "" && (book.titre.toLowerCase().includes(query) || book.auteur.toLowerCase().includes(query) || book.date.toLowerCase().includes(query))) {
           div1.classList.add("ring-2", "ring-violet-400/50", "bg-violet-50/40", "dark:bg-violet-950/20");
       }
        
       // Buttons dyal Status
       const status = document.createElement('button');
       status.textContent = "To-read"; 
       
       const status1 = document.createElement('button');
       status1.textContent = "Reading"; 
       
       const status2 = document.createElement('button');
       status2.textContent = "Read"; 

       function updateStatusUI() {
           [status, status1, status2].forEach(btn => {
               btn.className = "px-3 py-1 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all duration-200 hover:scale-105";
           });
           
           if (book.status === "reading") {
               status1.className = "px-3 py-1 text-xs font-semibold rounded-full bg-amber-500 text-white shadow-sm shadow-amber-500/30 scale-105 border border-transparent";
           } else if (book.status === "read") {
               status2.className = "px-3 py-1 text-xs font-semibold rounded-full bg-emerald-600 text-white shadow-sm shadow-emerald-600/30 scale-105 border border-transparent";
           } else {
               status.className = "px-3 py-1 text-xs font-semibold rounded-full bg-violet-600 text-white shadow-sm shadow-violet-600/30 scale-105 border border-transparent";
           }
       }
       updateStatusUI();
       
       const statusDiv = document.createElement('div');
       statusDiv.className = "flex gap-2 mt-3";
       
       const h1 = document.createElement('h1');
       h1.textContent = book.titre;
       h1.className = "text-slate-800 dark:text-slate-100 font-bold font-serif text-xl tracking-tight";
       
       const h2 = document.createElement('h2');
       h2.textContent = "Auteur : " + book.auteur;
       h2.className = "text-slate-600 dark:text-slate-400 text-sm font-medium";
       
       const p = document.createElement('p');
       p.textContent = "Date : " + book.date;
       p.className = "text-slate-400 dark:text-slate-500 text-xs";
       
       const p2 = document.createElement('p');
       if (book.genre && book.genre !== "") { 
           p2.textContent = book.genre;
           p2.className = "inline-block px-2.5 py-0.5 bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400 text-xs font-semibold rounded-md w-max border border-violet-100 dark:border-violet-900/50";
       }
       
       const p3 = document.createElement('p');
       p3.textContent = book.description;
       p3.className = "text-slate-600 dark:text-slate-300 text-sm mt-1 leading-relaxed";
       
       // Inputs de modification
       const titleInput = document.createElement('input');
       titleInput.type = "text";
       titleInput.value = book.titre;
       titleInput.className = "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2 rounded-xl text-lg font-bold hidden w-full focus:outline-none focus:ring-2 focus:ring-violet-500 transition"; 
       
       const auteurInput = document.createElement('input');
       auteurInput.type = "text";
       auteurInput.value = book.auteur;
       auteurInput.className = "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2 rounded-xl text-sm hidden w-full focus:outline-none focus:ring-2 focus:ring-violet-500 transition"; 

       const dateInput = document.createElement('input');
       dateInput.type = "date"; 
       dateInput.value = book.date;
       dateInput.className = "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2 rounded-xl text-sm hidden w-full focus:outline-none focus:ring-2 focus:ring-violet-500 transition"; 
       
       const genreInput = document.createElement('input');
       genreInput.type = "text";
       genreInput.value = book.genre || "";
       genreInput.className = "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2 rounded-xl text-sm hidden w-full focus:outline-none focus:ring-2 focus:ring-violet-500 transition";
       
       const descInput = document.createElement('input');
       descInput.type = "text";
       descInput.value = book.description || "";
       descInput.className = "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2 rounded-xl text-sm hidden w-full focus:outline-none focus:ring-2 focus:ring-violet-500 transition"; 
       
       const buttonDiv = document.createElement('div');
       buttonDiv.className = "flex sm:flex-col gap-2 justify-center shrink-0 w-full sm:w-auto";
       
       const modifyBtn = document.createElement('button');
       modifyBtn.textContent = "✎ Modifier"; 
       modifyBtn.className = "px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow active:scale-95";
       
       const deletBtn = document.createElement('button');
       deletBtn.textContent = "Supprimer"; 
       deletBtn.className = "px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow active:scale-95";

       const con = document.createElement('button');
       con.textContent = "Supprimer ce livre ?";
       con.className = "text-xs font-bold text-rose-600 dark:text-rose-400 hidden text-center animate-pulse"; 

       const confirm = document.createElement('button');
       confirm.textContent = "Confirmer"; 
       confirm.className = "px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl hidden transition-all duration-200 shadow-sm active:scale-95";

       const annule = document.createElement('button');
       annule.textContent = "Annuler"; 
       annule.className = "px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl hidden transition-all duration-200 active:scale-95";

       const saveBtn = document.createElement('button');
       saveBtn.textContent = "Sauvegarder";
       saveBtn.className = "px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl hidden transition-all duration-200 shadow-sm active:scale-95";
        
       modifyBtn.addEventListener('click', () => {
           h1.classList.add('hidden');
           p.classList.add('hidden');
           h2.classList.add('hidden');
           p2.classList.add('hidden');
           p3.classList.add('hidden');
           
           titleInput.classList.remove('hidden');
           dateInput.classList.remove('hidden');
           auteurInput.classList.remove('hidden');
           genreInput.classList.remove('hidden');
           descInput.classList.remove('hidden');
           
           modifyBtn.classList.add('hidden');
           saveBtn.classList.remove('hidden');
       });
        
       saveBtn.addEventListener('click', () => {
           if (titleInput.value.trim() !== ""){ book.titre = titleInput.value.trim(); }
           if (dateInput.value.trim() !== "") { book.date = dateInput.value.trim(); }  
           if (auteurInput.value.trim() !== "") { book.auteur = auteurInput.value.trim(); }
           book.genre = genreInput.value.trim();
           book.description = descInput.value.trim();
            
           localStorage.setItem("booksList", JSON.stringify(arrBooks));
           displayBooks(search.value);
       });

       deletBtn.addEventListener('click', () => {
           modifyBtn.classList.add('hidden');
           deletBtn.classList.add('hidden');
           con.classList.remove('hidden');
           confirm.classList.remove('hidden');
           annule.classList.remove('hidden');

           annule.addEventListener('click', () => {
               confirm.classList.add('hidden');
               annule.classList.add('hidden'); 
               con.classList.add('hidden');
               div1.classList.remove("bg-rose-50/90", "border-rose-200", "dark:bg-rose-950/30");

               modifyBtn.classList.remove('hidden');
               deletBtn.classList.remove('hidden');
           });
            
           div1.classList.add("bg-rose-50/90", "border-rose-200", "dark:bg-rose-950/30", "dark:border-rose-900/50");
           
           confirm.addEventListener('click', () => {
               arrBooks.splice(arrdelet, 1);
               localStorage.setItem("booksList", JSON.stringify(arrBooks));
               displayBooks(search.value);
           });
       });
        
       status.addEventListener('click', () => {
           book.status = "to-read";
           localStorage.setItem("booksList", JSON.stringify(arrBooks));
           updateStatusUI();
       });
       
       status1.addEventListener('click', () => {
           book.status = "reading";
           localStorage.setItem("booksList", JSON.stringify(arrBooks));
           updateStatusUI();
       });
       
       status2.addEventListener('click', () => {
           book.status = "read";
           localStorage.setItem("booksList", JSON.stringify(arrBooks));
           updateStatusUI();
       });

       buttonDiv.appendChild(modifyBtn);
       buttonDiv.appendChild(saveBtn);
       buttonDiv.appendChild(deletBtn);
       buttonDiv.appendChild(con);
       buttonDiv.appendChild(confirm);
       buttonDiv.appendChild(annule);
        
       statusDiv.appendChild(status);
       statusDiv.appendChild(status1);
       statusDiv.appendChild(status2);
        
       div.appendChild(h1);
       div.appendChild(titleInput); 
       div.appendChild(h2);
       div.appendChild(auteurInput); 
       div.appendChild(p);
       div.appendChild(dateInput);  
       if (book.genre && book.genre !== "") {
           div.appendChild(p2);
           div.appendChild(genreInput); 
       }
       if (book.description && book.description !== "") {
           div.appendChild(p3);
           div.appendChild(descInput);
       }
       div.appendChild(statusDiv);
       
       div1.appendChild(div);
       div1.appendChild(buttonDiv);

       books.appendChild(div1);
    });
}

displayBooks();

search.addEventListener('input', () => {
    displayBooks(search.value);
});

titre.addEventListener('input', ()=>{
    if (titre.value.trim() === "" || titre.value.length > 30 || titre.value.length < 3) {
        titreErour.textContent = "Erreur (3 - 30 caractères)";
        titreErour.classList.remove('hidden');
    } else {
        titreErour.classList.add('hidden');
    }
});

auteur.addEventListener('input', ()=>{
    if (auteur.value.trim() === "" || auteur.value.length > 30 || auteur.value.length < 3) {
        auteurErour.textContent = "Erreur (3 - 30 caractères)";
        auteurErour.classList.remove('hidden');
    } else {
        auteurErour.classList.add('hidden');
    }
});

genre.addEventListener('input', ()=>{
    if (genre.value.trim() !== "" && (genre.value.length > 20 || genre.value.length < 3)) {
        genreErour.textContent = "Erreur (3 - 20 caractères)";
        genreErour.classList.remove('hidden');
    } else {
        genreErour.classList.add('hidden');
    }
});

description.addEventListener('input', ()=>{
    if (description.value.trim() !== "" && (description.value.length > 40 || description.value.length < 3)) {
        descriptionErour.textContent = "Erreur (3 - 40 caractères)";
        descriptionErour.classList.remove('hidden');
    } else {
        descriptionErour.classList.add('hidden');
    }
});

ajouterLiver.addEventListener('click', function () {
    let errour = false;
    
    if (titre.value.trim() === "" || titre.value.length > 30 || titre.value.length < 3) {
        titreErour.textContent = "Erreur (3 - 30 caractères)";
        titreErour.classList.remove('hidden');
        errour = true;
    } else {
        titreErour.classList.add('hidden');
    }
    
    if (auteur.value.trim() === "" || auteur.value.length > 30 || auteur.value.length < 3) {
        auteurErour.textContent = "Erreur (3 - 30 caractères)";
        auteurErour.classList.remove('hidden');
        errour = true;
    } else {
        auteurErour.classList.add('hidden');
    }
    
    if (date.value === "") {
        dateErrour.textContent = "Erreur (set date)";
        dateErrour.classList.remove('hidden');
        errour = true;
    } else {
        dateErrour.classList.add('hidden');
    }
    
    if (errour === false) {
        const newBook = {
            titre: titre.value,
            auteur: auteur.value,
            date: date.value,
            genre: genre.value,
            description: description.value,
            status: "to-read"
        };
        
        arrBooks.push(newBook);
        localStorage.setItem("booksList", JSON.stringify(arrBooks));
        
        displayBooks(search.value);
        
        titre.value = '';
        auteur.value = '';
        date.value = '';
        genre.value = '';
        description.value = '';
    }
});