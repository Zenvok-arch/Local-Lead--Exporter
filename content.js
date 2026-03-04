console.log("Lead exporter content script loaded");
// getiing the individual card selector 
let card = document.querySelectorAll('div[jscontroller="AtSb"]')[0];

// getiing the all card selector 
let cardNodes = document.querySelectorAll('div[jscontroller="AtSb"]');

// getting the role heading from the card 
// card.querySelector('[role="heading"]').innerText;
// let businessName = card.querySelector('[role="heading"]').innerText


// getting rating element 
// let ratingElement = card.querySelector('[aria-label*="Rated"]')
// ratingElement.getAttribute('aria-label')

// converting notes into an array 
let cards = [...cardNodes]

// extracting data from the dom
function exportLeads() {
let leads = cards.map(card => {
    let businessName = card.querySelector('[role="heading"]').innerText;
    let ratingElement = card.querySelector('[aria-label*="Rated"]')
    let ratingAttribute = ratingElement.getAttribute('aria-label')
    let ratingMatch = ratingAttribute.match(/Rated ([\d.]+)/)
    let reviewMatch = ratingAttribute.match(/,\s([\d.,Kk]+)\suser/)
    let linkNodes= card.querySelectorAll('a');
    let links = [...linkNodes]

    let websiteLink = links.find(link => {
        let href = link.getAttribute("href");
        return href &&
            href.startsWith("http") &&
            !href.includes("google") &&
            !href.includes("/maps");
    })
    let finalWebsite = websiteLink
        ? websiteLink.getAttribute("href")
        : null;
    let phoneMatch = card.innerText.match(/(\+?\d[\d\s-]{8,}\d)/);

   

    return { Name: businessName, Rating: ratingMatch ? ratingMatch[1] : null, Review: reviewMatch ? reviewMatch[1] : null , Website : finalWebsite ,Phone: phoneMatch ? phoneMatch[1] : null}
})


let headers = ['Name','Rating','Review','Website','Phone'];

let rows = leads.map(lead => {
    return headers.map(header => {
        let value = lead[header]  || "";
        return `"${value}"`
    }).join(",")
});

let csvContent = [
    headers.join(","),
    ...rows,
].join("\n")

let blob = new Blob([csvContent],{type : "text/csv"});
let url = URL.createObjectURL(blob);

let a = document.createElement("a");
a.href = url;
a.download = "leads.csv";

document.body.appendChild(a);
a.click()
document.body.removeChild(a);
URL.revokeObjectURL(url);


}

chrome.runtime.onMessage.addListener((request) => {
    console.log("Message received:", request);

    if (request.action === "EXPORT_LEADS") {
        console.log("Export triggered");
        exportLeads();
    }
});
