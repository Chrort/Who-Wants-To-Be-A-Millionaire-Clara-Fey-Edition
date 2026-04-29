let q = [
    [
        {q: "Im Dezember 2024 erschien die dritte Ausgabe der Schülerzeitung:", a1: "CLARAuszeiger", a2: "CLARAnstattzeiger", a3: "CLARAnzeiger", a4: "CLARAußerzeiger", r: "a3"},
        {q: "Seit dem Schuljahr 2008/2009 steht das Clara Fey unter dem Konzept der:", a1: "Uni-Edukation", a2: "Bi-Edukation", a3: "Tri-Edukation", a4: "Quadr-Edukation", r: "a2"},
        {q: "Charakteristisch für den Neubau ist das Flach-", a1: "mach", a2: "bach", a3: "wach", a4: "dach", r: "a4"},
        {q: "5 Stunden, 6 Stunden oder", a1: "lang: Lauf", a2: "mittel: Punkt", a3: "normal: Fall", a4: "kurz: Tag", r: "a4"},
        {q: "Was bedeutet das 'F' in CFG?", a1: "Forschung", a2: "Frieden", a3: "Fey", a4: "Frühbildung", r: "a3"}
    ],
    [
        {q: "Das CFG kooperiert seit 1982 mit welcher Schule?", a1: "AKO", a2: "AMOS", a3: "KAG", a4: "NCG", r: "a1"},
        {q: "Was ist die Adresse des CFGs?", a1: "Beethovenalle 16", a2: "Königsplatz 1", a3: "Rheinallee 5", a4: "Dürenstraße 3", r: "a3"},
        {q: "Welche Bahn lässt sich auf dem CFG-Gelände finden?", a1: "Auto", a2: "Eisenbahn", a3: "Tartan", a4: "Bimmel", r: "a3"},
    ],
    [
        {q: "Im welchem Schuljahr kam die erste Jungsklasse?", a1: "02/03", a2: "05/06", a3: "08/09", a4: "11/12", r: "a3"},
        {q: "Seit 2023 ist der Schulleiter des CFGs", a1: "Christof Daamen", a2: "Christoph Darmen", a3: "Christof Damen", a4: "Christoph Dahmen", r: "a4"},
        {q: "Welche Farbe dominiert das CFG-Logo?", a1: "Grün", a2: "Rot", a3: "Blau", a4: "Gelb", r: "a1"}
    ],
    [
        {q: "Wann wurde Clara Fey geboren?", a1: "1615", a2: "1715", a3: "1815", a4: "1915", r: "a3"},
        {q: "Welcher Papst sprach Clara Fey selig?", a1: "Johannes Paul I", a2: "Johannes Paul II", a3: "Benedikt XVI", a4: "Franziskus", r: "a4"},
        {q: "Welche dieser Raumnummern existiert nicht?", a1: "R031", a2: "R136", a3: "R225", a4: "R305", r: "a2"},
    ],
    [
        {q: "Wann wurde das CFG gegründet?", a1: "1856", a2: "1896", a3: "1901", a4: "1919", r: "a2"},
        {q: "In welcher Stadt wurde Clara Fey geboren?", a1: "Aachen", a2: "Bamberg", a3: "Calbe", a4: "Darmstadt", r: "a1"},
        {q: "Als was wurde die untere Turnhalle früher genutzt?", a1: "Schwimmbad", a2: "Turnhalle", a3: "Lagerräume", a4: "Existierte nicht", r: "a1"},
        {q: "Welcher Orden wurde von Clara Fey gegründet?", a1: "Arme-Schulschwestern", a2: "Schwestern vom armen Kinde Jesus", a3: "Clara-Fey-Schwestern", a4: "Dominikanerinnen von Bonn", r: "a2"}
    ],
    [
        {q: "Wer war nie die Schulleitung des CFG's?", a1: "Birgit Heinen", a2: "Marieluise Pretzell", a3: "Christoph Dahmen", a4: "Ingrid Noll", r: "a4"},
        {q: "Welchen Beruf übte Clara Feys Vater aus?", a1: "Tuchfabrikant", a2: "Hutmacher", a3: "Kesselschmied", a4: "Buchführer", r: "a1"},
        {q: "Im welchen Jahr wurde der Neubau fertiggestellt?", a1: "2013", a2: "2015", a3: "2017", a4: "2019", r: "a3"}
    ],
    [
        {q: "Wie viele Lehrkräfte/Referendare sind derzeit am CFG angestellt", a1: "~60", a2: "~65", a3: "~70", a4: "~75", r: "a1"},
        {q: "Wie groß ist die Nutzfläche vom Neubau des CFGs?", a1: "~1000m²", a2: "~1300m²", a3: "~1600m²", a4: "~1900m²", r: "a2"},
        {q: "Was war das Abi-Motto des Jahrgangs 2024?", a1: "Clarachella - 12 Jahre feyern", a2: "Feynal Countdown - 12 Jahre runtergezählt", a3: "Clara Fall - 12 Jahre, 1 Urteil", a4: "Clara Feyght - 12 Jahre Kampf um Punkte", r: "a4"},
        {q: "In welcher anderen Stadt gibt es auch eine Clara-Fey Schule?", a1: "Münster", a2: "Cham", a3: "Rotenburg", a4: "Schleiden", r: "a4"},
    ],
    [
        {q: "In welchem heutigem Land starb Clara Fey?", a1: "Belgien", a2: "Deutschland", a3: "Frankreich", a4: "Niederlande", r: "a4"},
        {q: "3 Jahre nach der Seligsprechung Clara Feys fand was statt?", a1: "Umbenennung der Schulkapelle", a2: "Umstellung auf G9", a3: "Anerkennung als MINT-freundliche Schule", a4: "125 Jahre CFG", r: "a4"},
    ],
];

const question = document.getElementById("questionText");
const status = document.getElementById("status");
const a = document.querySelectorAll(".a");
const loosingAnimationDiv = document.getElementById("loosingAnimationDiv");
const timerDiv = document.getElementById("timer");

let currentQ;
let currentS = 1;
let timerIntervall;
let timerSeconds;

//führt funktionen nach laden aus
window.onload = () => {
    completeStatus();
    joker();
    visualizeQ();
}

//erstellt die statusboxen
const completeStatus = () => {
    for(let i = 0; i < 9; i++){
        let statusBox = document.createElement("div");
        statusBox.id = `statusBox${8 - i}`;
        statusBox.className = `statusBoxes`;
        statusBox.innerHTML = `Frage ${8 - i}`;
        document.getElementById("status").appendChild(statusBox);
    }
    document.getElementById(`statusBox${currentS}`).classList.add("statusBoxCurrent");
}

//randomized die aktuelle frage und viusualisiert sie
const visualizeQ = () => {
    timerDiv.innerHTML = "01:00";

    currentQ = Math.floor(Math.random() * q[currentS - 1].length);

    question.innerHTML = q[currentS - 1][currentQ].q;
    for(let i = 0; i < 4; ++i){
        document.getElementById(`a${i + 1}`).innerHTML = q[currentS - 1][currentQ][`a${i + 1}`];
        delayAnswers(i);
    }

    setTimeout(() => {
        timerSeconds = 59;
        timerIntervall = setInterval(() => {
            timer();
        }, 1000);

        document.getElementById("blockClicking").style.display = "none";
    }, 500 * 4);

}

//setzt den timer auf 01:00 und gibt alle 1000ms -1 zu timerSeconds
const timer = () => {
    timerDiv.innerHTML = `00:${timerSeconds}`;
    timerSeconds--;

    timerSeconds == -1 ? gameOverTime() : null;
}

//wenn zeit abgelaufen game endet
const gameOverTime = () => {
    clearInterval(timerIntervall);

    gameOver(false, "a1");
    for(let i = 2; i < 5; i++){
        document.getElementById(`a${i}`).classList.toggle("wrongAnswer");
    }
}

//sorgt für das langsame aufpoppen der antworten
const delayAnswers = i => {
    setTimeout(() => {
        document.getElementById(`a${i + 1}`).style.color = "white";
    }, 500 * i);
}

//vom html element p = id der geklickten antwort
const checkAnswer = p => {
    clearInterval(timerIntervall);

    document.getElementById("blockClicking").style.display = "flex";
    p == q[currentS - 1][currentQ].r ?  rightAnswerAnimation() : gameOver(false, p);
}

//setzt die farben zurück; schaut ob man evtl. schon gewonne hat
const nextQ = () => {
    for(let i = 0; i < 4; ++i){
        document.getElementById(`a${i + 1}`).style.color = "transparent";
    }

    setTimeout(() => {
        currentS == 8 ? gameOver(true) : null;
        document.getElementById(`statusBox${currentS}`).classList.remove("statusBoxCurrent");
        currentS++;
        document.getElementById(`statusBox${currentS}`).classList.add("statusBoxCurrent");

    visualizeQ();
    }, 1000);
}


//styled den joker button und eventListener
const joker = () => {
    const jokerDiv = document.getElementById("statusBox0");

    jokerDiv.innerHTML = "<abbr title='Verfügbar | Klicke zum nutzen'>50/50</abbr>";

    jokerDiv.addEventListener('click', () => {
        jokerDiv.innerHTML = "<abbr title='Bereits genutzt'>50/50</abbr>";
        jokerDiv.style.backgroundColor = "transparent";
        jokerDiv.style.color = "rgb(213, 113, 42)";
        jokerDiv.style.pointerEvents = "none";
        useJoker();
    })
}

//lässt zwei falsche antworten verschwinden
const useJoker = () => {
    let firstA;
    let secondA ;

    while(firstA == q[currentS - 1][currentQ].r || secondA == q[currentS - 1][currentQ].r || firstA == secondA){
        firstA = `a${Math.ceil(Math.random() * 4)}`;
        secondA = `a${Math.ceil(Math.random() * 4)}`;
    }

    document.getElementById(firstA).style.color = "transparent";
    document.getElementById(secondA).style.color = "transparent";
}

//wenn falsch beantwortet oder 8 fragen richtig
const gameOver = (won, id) => {
    won ? winningAnimation() : loosingAnimation(id);
}

//färbt und entfärbt die richtige antwort
const rightAnswerAnimation = () => {
    document.getElementById(q[currentS - 1][currentQ].r).classList.add("rightAnswer");
    setTimeout(() => {
        document.getElementById(q[currentS - 1][currentQ].r).classList.remove("rightAnswer");
        nextQ();
    }, 3000);
}

//verhindert klicken und färbt gold
const winningAnimation = () => {
    clearInterval(timerIntervall);
    document.getElementById("blockClicking").style.display = "flex";
    document.getElementById("goBackBtn").style.display = "flex";

    document.documentElement.style.setProperty('--transparent', 'rgba(212, 175, 55, .8)');

}

//Animation nach einer falsch beantworteten Frage
const loosingAnimation = id => {
    clearInterval(timerIntervall);

    document.getElementById(id).classList.toggle("wrongAnswer");

    loosingAnimationDiv.style.visibility = "visible";
    loosingAnimationDiv.style.zIndex = "2";

    setTimeout(() => {
        document.getElementById(q[currentS - 1][currentQ].r).classList.toggle("rightAnswer");
    }, 500);
    
    document.getElementById("blockClicking").style.display = "none";

    document.getElementById("slideInRight").style.translate = "calc(-50vw)";
    document.getElementById("slideInLeft").style.translate = "calc(50vw)";

    setTimeout(() => {
        document.getElementById("summary").style.display = "flex";
        document.getElementById("questionCount").innerHTML = `${currentS} / 8`;
    }, 4000);
}

//leitet zurück zur index.html
const goBack = () => {
    window.location.href = "../index.html";
}
