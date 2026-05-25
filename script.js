/**
 Questa sezione contiene l'array principale dei personaggi disponibili nel gioco.

 Ogni elemento dell'array è un oggetto, e ogni oggetto rappresenta un personaggio.
 Ogni personaggio ha una serie di proprietà che permettono al programma di
 distinguerlo dagli altri attraverso le domande fatte al giocatore.

 Le proprietà booleane, cioè quelle con valore true o false, servono per filtrare
 progressivamente i personaggi in base alle risposte date dall'utente.

 Per esempio:
 uomo: true significa che il personaggio è uomo.
 uomo: false significa che il personaggio non è uomo.

 Come ultima proprietà vi è l'indizio, essenziale poiché permette di distinguere
 tra i personaggi che hanno caratteristiche generali identiche.

 Per esempio Galileo Galilei e Antoine Lavoisier sono entrambi uomini,
 scienziati, nati prima del 1800 e non vissuti dopo il 1900.
 Senza una domanda unica basata sull'indizio, il gioco potrebbe rispondere
 uno come l'altro, perché le loro proprietà generali sarebbero uguali.

 In questo modo, invece, dopo le domande generali, il programma può usare
 l'indizio per arrivare a una risposta precisa.
 */

const characters = [
    {
        name: "Marie Curie",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha studiato la radioattività"
    },
    {
        name: "Ada Lovelace",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "è considerata la prima programmatrice della storia"
    },
    {
        name: "Rosalind Franklin",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha contribuito alla scoperta della struttura del DNA"
    },
    {
        name: "Katherine Johnson",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha fatto calcoli importanti per la NASA"
    },
    {
        name: "Hedy Lamarr",
        uomo: false,
        scienziato: true,
        artista: true,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "era attrice e inventrice"
    },
    {
        name: "Florence Nightingale",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: false,
        indizio: "ha migliorato la professione infermieristica"
    },
    {
        name: "Hypatia",
        uomo: false,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "era una matematica e filosofa dell'antichità"
    },
    {
        name: "Artemisia Gentileschi",
        uomo: false,
        scienziato: false,
        artista: true,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "era una pittrice barocca italiana"
    },

    {
        name: "Antoine Lavoisier",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "è considerato il padre della chimica moderna"
    },
    {
        name: "Louis Pasteur",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: false,
        indizio: "ha sviluppato la pastorizzazione"
    },
    {
        name: "Joseph Louis Proust",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha formulato la legge delle proporzioni definite"
    },
    {
        name: "Albert Einstein",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha formulato la teoria della relatività"
    },
    {
        name: "Nikola Tesla",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha lavorato sulla corrente alternata"
    },
    {
        name: "Isaac Newton",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha studiato la gravità"
    },
    {
        name: "Archimede",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "è famoso per il principio della spinta nell'acqua"
    },
    {
        name: "John Von Neumann",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha contribuito all'informatica moderna"
    },
    {
        name: "George Boole",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: false,
        indizio: "ha creato l'algebra booleana"
    },
    {
        name: "Gustave Eiffel",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: false,
        vissutoPost1900: true,
        indizio: "ha progettato una famosa torre a Parigi"
    },
    {
        name: "Blaise Pascal",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha lavorato sul calcolo delle probabilità"
    },
    {
        name: "Galileo Galilei",
        uomo: true,
        scienziato: true,
        artista: false,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha migliorato il telescopio e studiato il movimento dei pianeti"
    },
    {
        name: "Michelangelo Buonarroti",
        uomo: true,
        scienziato: false,
        artista: true,
        musicista: false,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha dipinto la Cappella Sistina"
    },
    {
        name: "Ludwig Van Beethoven",
        uomo: true,
        scienziato: false,
        artista: false,
        musicista: true,
        natoPre1800: true,
        vissutoPost1900: false,
        indizio: "ha composto la Nona Sinfonia"
    }
];

/**
 Questa sezione contiene le domande generali, ovvero quelle
 che vanno a filtrare in base a quelle che sono le "macro"
 proprietà, cioè quelle che più personaggi possono condividere.

 Ogni domanda è un oggetto composto da due parti:
 - text: contiene il testo della domanda che verrà mostrato all'utente.
 - filter: contiene la funzione che decide quali personaggi devono rimanere.

 La funzione filter riceve due parametri:
 - ch: il personaggio corrente che viene controllato.
 - yes: la risposta data dall'utente, dove true significa "Sì" e false significa "No".

 La funzione restituisce true se il personaggio deve rimanere tra quelli possibili,
 oppure false se deve essere eliminato.

 Per esempio, nella domanda "Il tuo personaggio è uomo?":
 - se l'utente risponde "Sì", rimangono solo i personaggi con uomo: true.
 - se l'utente risponde "No", rimangono solo i personaggi con uomo: false.

 Se queste domande non bastano ad arrivare a indovinare il personaggio,
 si passerà allora alla ricerca basata sugli indizi.
 */

const questions = [
    {
        text: "Il tuo personaggio è uomo?",
        filter: function(ch, yes) {
            return yes ? ch.uomo : !ch.uomo;
        }
    },
    {
        text: "Il tuo personaggio è uno scienziato?",
        filter: function(ch, yes) {
            return yes ? ch.scienziato : !ch.scienziato;
        }
    },
    {
        text: "Il tuo personaggio è un artista?",
        filter: function(ch, yes) {
            return yes ? ch.artista : !ch.artista;
        }
    },
    {
        text: "Il tuo personaggio è un musicista?",
        filter: function(ch, yes) {
            return yes ? ch.musicista : !ch.musicista;
        }
    },
    {
        text: "Il tuo personaggio è nato prima del 1800?",
        filter: function(ch, yes) {
            return yes ? ch.natoPre1800 : !ch.natoPre1800;
        }
    },
    {
        text: "Il tuo personaggio è vissuto dopo il 1900?",
        filter: function(ch, yes) {
            return yes ? ch.vissutoPost1900 : !ch.vissutoPost1900;
        }
    }
];

/**
 Queste variabili tengono conto dello stato corrente del gioco.
 Sono fondamentali perché permettono al programma di ricordare a che punto
 della partita si trova l'utente.

 remaining: array in cui si andranno a copiare i personaggi, e da cui gradualmente
 si filtreranno i personaggi in base alle risposte date dal giocatore.

 All'inizio della partita contiene tutti i personaggi.
 Dopo ogni risposta, invece, contiene solo i personaggi che rispettano
 le risposte date fino a quel momento.

 currentQuestionIdx: indica l'indice corrente della domanda generale a cui si è arrivati,
 viene incrementato ogni volta che si risponde a una domanda ed è usato come indice di
 accesso nell'array delle domande generali per mostrare la domanda corrente.

 Per esempio:
 currentQuestionIdx = 0 significa che si sta usando la prima domanda.
 currentQuestionIdx = 1 significa che si sta usando la seconda domanda.

 uniqueMode: flag usato per indicare se si è arrivati alla fase delle domande basate su indizi,
 è utilizzato successivamente nel codice per cambiare il comportamento dell'applicativo durante
 la fase di domande uniche.

 Quando uniqueMode è false, il gioco usa le domande generali.
 Quando uniqueMode è true, il gioco usa gli indizi dei personaggi rimasti.

 uniqueIndex: equivalente di 'currentQuestionIdx' ma per le domande uniche, cioè per la proprietà
 'indizio' di ciascun personaggio.

 Serve per sapere quale personaggio dell'array remaining si sta controllando durante
 la fase degli indizi.
 */

let remaining = [];
let currentQuestionIdx = 0;
let uniqueMode = false;
let uniqueIndex = 0;

/**
 Assegnazione degli elementi HTML a variabili estratti con l'id corrispondente.

 document.getElementById(...) serve per prendere dalla pagina HTML un elemento
 specifico usando il suo id.

 Queste variabili vengono poi usate nel codice per modificare il contenuto della pagina,
 mostrare le domande, mostrare il risultato, abilitare o disabilitare i pulsanti
 e far ricominciare la partita.
 */

const charListEl = document.getElementById("characterList");
const questionEl = document.getElementById("questionText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const resultEl = document.getElementById("resultText");
const restartBtn = document.getElementById("restartBtn");

/**
 Mostra la lista dei personaggi nella pagina.

 Prima svuota il contenuto dell'elemento charListEl, così si evita di duplicare
 i nomi nel caso in cui la funzione venga richiamata più volte.

 Poi usa forEach per scorrere tutti i personaggi presenti nell'array characters.

 Per ogni personaggio:
 - crea un nuovo elemento <li>.
 - inserisce dentro l'elemento <li> il nome del personaggio.
 - aggiunge l'elemento <li> alla lista HTML.

 In questo modo la lista visibile nella pagina viene generata automaticamente
 partendo dall'array characters.
 */

function renderCharacterList() {
    charListEl.innerHTML = "";

    characters.forEach(function(character) {
        const li = document.createElement("li");
        li.textContent = character.name;
        charListEl.appendChild(li);
    });
}

/**
 Inizia una nuova partita, è utilizzata anche quando si ricomincia il gioco
 per resettare lo stato di tutte le variabili.

 La riga characters.slice() crea una copia dell'array characters.
 Questa copia viene assegnata a remaining.

 È importante usare una copia perché durante il gioco l'array remaining viene filtrato,
 cioè vengono eliminati i personaggi che non corrispondono alle risposte dell'utente.

 L'array characters, invece, deve rimanere sempre completo, così quando si ricomincia
 la partita si possono recuperare tutti i personaggi originali.

 La funzione inoltre:
 - riporta currentQuestionIdx a 0.
 - imposta uniqueMode su false.
 - riporta uniqueIndex a 0.
 - cancella eventuali risultati o domande precedenti.
 - riabilita i pulsanti Sì e No.
 - nasconde il pulsante Ricomincia.
 - mostra la prima domanda.
 */

function startGame() {
    remaining = characters.slice();

    currentQuestionIdx = 0;
    uniqueMode = false;
    uniqueIndex = 0;

    resultEl.textContent = "";
    questionEl.textContent = "";

    yesBtn.disabled = false;
    noBtn.disabled = false;

    restartBtn.style.display = "none";

    showQuestion();
}

/**
 Mostra la domanda corrente in base allo stato del gioco.

 Questa funzione controlla prima di tutto quanti personaggi sono ancora rimasti
 nell'array remaining.

 Se remaining.length è uguale a 0, significa che nessun personaggio corrisponde
 alle risposte date dall'utente, quindi il gioco termina con un messaggio di errore.

 Se remaining.length è uguale a 1, significa che è rimasto un solo personaggio possibile,
 quindi il gioco può concludere la partita mostrando quel personaggio come risultato.

 Se invece ci sono ancora più personaggi e ci sono ancora domande generali disponibili,
 viene mostrata la domanda generale corrente usando currentQuestionIdx.

 Quando tutte le domande generali sono finite, ma rimangono ancora più personaggi,
 il gioco entra nella modalità degli indizi unici impostando uniqueMode su true
 e chiamando showUniqueQuestion().
 */

function showQuestion() {
    if (remaining.length === 0) {
        gameOver("Nessun personaggio corrisponde alle tue risposte.");
        return;
    }

    if (remaining.length === 1) {
        gameOver("Il tuo personaggio è <strong>" + remaining[0].name + "</strong>!");
        return;
    }

    if (currentQuestionIdx < questions.length) {
        questionEl.textContent = questions[currentQuestionIdx].text;
        return;
    }

    uniqueMode = true;
    showUniqueQuestion();
}

/**
 Mostra una domanda con un indizio unico.
 Questo evita errori quando più personaggi hanno le stesse proprietà generali.

 Questa funzione viene usata solo quando le domande generali non sono bastate
 a trovare un solo personaggio.

 uniqueIndex indica quale personaggio dell'array remaining si sta controllando.

 Se uniqueIndex diventa maggiore o uguale alla lunghezza di remaining, significa
 che sono stati controllati tutti i personaggi rimasti, ma l'utente ha sempre
 risposto "No". In quel caso il gioco termina dicendo che non è riuscito
 a indovinare il personaggio.

 Altrimenti viene mostrata una domanda costruita usando l'indizio del personaggio
 corrente.

 Per esempio:
 "Il tuo personaggio ha migliorato il telescopio e studiato il movimento dei pianeti?"
 */

function showUniqueQuestion() {
    if (uniqueIndex >= remaining.length) {
        gameOver("Non sono riuscito a indovinare il personaggio.");
        return;
    }

    questionEl.textContent = "Il tuo personaggio " + remaining[uniqueIndex].indizio + "?";
}

/**
 Gestisce la risposta dell'utente, in base allo stato attuale del gioco,
 cioè fase di domande generali o fase di domande uniche.

 answerYes contiene la risposta dell'utente:
 - true significa che l'utente ha cliccato sul pulsante Sì.
 - false significa che l'utente ha cliccato sul pulsante No.

 Se uniqueMode è true, significa che il gioco si trova nella fase degli indizi,
 quindi viene chiamata la funzione handleUniqueAnswer.

 Se uniqueMode è false, significa che il gioco si trova ancora nella fase
 delle domande generali, quindi viene chiamata la funzione handleNormalAnswer.
 */

function handleAnswer(answerYes) {
    if (uniqueMode) {
        handleUniqueAnswer(answerYes);
    } else {
        handleNormalAnswer(answerYes);
    }
}

/**
 Gestisce le risposte alle domande generali.

 Prima prende la domanda corrente dall'array questions usando currentQuestionIdx.
 Questa domanda viene salvata nella variabile question.

 Poi filtra l'array remaining usando il metodo .filter().

 .filter() scorre tutti i personaggi ancora rimasti e crea un nuovo array
 contenente solo quelli per cui la funzione restituisce true.

 Per ogni personaggio dell'array remaining, viene chiamata la funzione
 question.filter(character, answerYes).

 Questa funzione controlla se il personaggio deve rimanere in base alla domanda
 corrente e alla risposta data dall'utente.

 Dopo il filtro, currentQuestionIdx viene aumentato di 1, così alla prossima
 domanda si passerà alla domanda generale successiva.

 Infine viene chiamata showQuestion(), che decide se mostrare un'altra domanda,
 passare agli indizi oppure terminare il gioco.
 */

function handleNormalAnswer(answerYes) {
    const question = questions[currentQuestionIdx];

    remaining = remaining.filter(function(character) {
        return question.filter(character, answerYes);
    });

    currentQuestionIdx++;

    showQuestion();
}

/**
 Gestisce le risposte agli indizi unici.

 Questa funzione viene usata solo quando uniqueMode è true, cioè quando il gioco
 è arrivato alla fase degli indizi.

 Se l'utente risponde "Sì", significa che l'indizio mostrato corrisponde
 al personaggio pensato dall'utente.

 In questo caso il gioco termina e mostra il nome del personaggio corrente,
 cioè remaining[uniqueIndex].name.

 Se invece l'utente risponde "No", significa che il personaggio corrente
 non è quello giusto.

 In questo caso uniqueIndex viene aumentato di 1, così il gioco passerà
 all'indizio del personaggio successivo rimasto nell'array remaining.

 Dopo aver aumentato uniqueIndex, viene chiamata di nuovo showUniqueQuestion()
 per mostrare il prossimo indizio.
 */

function handleUniqueAnswer(answerYes) {
    if (answerYes) {
        gameOver("Il tuo personaggio è <strong>" + remaining[uniqueIndex].name + "</strong>!");
    } else {
        uniqueIndex++;
        showUniqueQuestion();
    }
}

/**
 Termina il gioco.

 Questa funzione riceve un parametro chiamato message, che contiene il messaggio
 da mostrare all'utente.

 Quando il gioco termina:
 - la domanda corrente viene cancellata.
 - il risultato viene mostrato dentro resultEl.
 - i pulsanti Sì e No vengono disabilitati.
 - il pulsante Ricomincia viene reso visibile.

 resultEl.innerHTML viene usato al posto di textContent perché alcuni messaggi
 contengono il tag <strong>, utile per mostrare il nome del personaggio in grassetto.
 */

function gameOver(message) {
    questionEl.textContent = "";
    resultEl.innerHTML = message;

    yesBtn.disabled = true;
    noBtn.disabled = true;

    restartBtn.style.display = "inline-block";
}

/**
 Questa sezione collega i pulsanti HTML alle funzioni JavaScript.

 addEventListener permette di eseguire una funzione quando succede un evento.
 In questo caso l'evento usato è "click", cioè quando l'utente clicca un pulsante.

 Quando l'utente clicca il pulsante Sì, viene chiamata handleAnswer(true).
 Quando l'utente clicca il pulsante No, viene chiamata handleAnswer(false).

 In questo modo il programma sa quale risposta è stata data e può aggiornare
 la lista dei personaggi rimasti.
 */

yesBtn.addEventListener("click", function() {
    handleAnswer(true);
});

noBtn.addEventListener("click", function() {
    handleAnswer(false);
});

/**
 Quando l'utente clicca il pulsante Ricomincia, viene chiamata startGame().
 Questo permette di resettare la partita e ripartire dalla prima domanda.
 */

restartBtn.addEventListener("click", function() {
    startGame();
});

/**
 Queste due funzioni vengono chiamate appena il file JavaScript viene caricato.

 renderCharacterList() mostra nella pagina la lista di tutti i personaggi disponibili.

 startGame() inizializza lo stato del gioco e mostra la prima domanda.

 In questo modo l'utente può iniziare subito a giocare senza dover premere
 un pulsante iniziale.
 */

renderCharacterList();
startGame();