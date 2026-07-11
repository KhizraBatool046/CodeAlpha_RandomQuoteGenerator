const quotes = [
{
    text: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
},
{
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
},
{
    text: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
},
{
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan"
},
{
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
},
{
    text: "Be yourself, everyone is already taken.",
    author: "Oscar Wilde"    
},
{
    text: "You only live once, but if you do it right, once is enough!",
    author: "Mae West"
}
];

function generateQuote(){

let randomIndex =
Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText =
quotes[randomIndex].text;

document.getElementById("author").innerText =
"- " + quotes[randomIndex].author;
}
function copyQuote() {
    const quote = document.getElementById("quote").innerText;
    const author = document.getElementById("author").innerText;

    navigator.clipboard.writeText(`${quote} ${author}`);

    alert("Quote copied successfully!");
}

function shareQuote() {

    const quote = document.getElementById("quote").innerText;
    const author = document.getElementById("author").innerText;

    if (navigator.share) {

        navigator.share({
            title: "Random Quote",
            text: `${quote}\n${author}`
        });

    } else {

        alert("Sharing is not supported in this browser.");

    }
}
function toggleMode(){

    document.body.classList.toggle("dark");

    let btn = document.getElementById("theme-btn");

    if(document.body.classList.contains("dark")){
        btn.innerHTML = "☀️";
    }
    else{
        btn.innerHTML = "🌙";
    }

}
generateQuote();
copyQuote();
shareQuote();
toggleMode()