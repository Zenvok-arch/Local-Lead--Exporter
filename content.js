console.log("Lead exporter content script loaded");

function exportLeads() {

    let cardNodes = document.querySelectorAll('div[jscontroller="AtSb"]');
    let cards = [...cardNodes];

    console.log("Cards found:", cards.length);

    let leads = cards.map(card => {

        // ✅ Name
        let nameEl = card.querySelector('[role="heading"]');
        let businessName = nameEl ? nameEl.innerText : null;

        // ✅ Rating + Reviews
        let ratingElement = card.querySelector('[aria-label*="Rated"]');

        let ratingAttribute = ratingElement
            ? ratingElement.getAttribute('aria-label')
            : null;

        let ratingMatch = ratingAttribute
            ? ratingAttribute.match(/Rated ([\d.]+)/)
            : null;

        let reviewMatch = ratingAttribute
            ? ratingAttribute.match(/,\s([\d.,Kk]+)\suser/)
            : null;

        // ✅ Website
        let links = [...card.querySelectorAll('a')];

        let websiteLink = links.find(link => {
            let href = link.getAttribute("href");
            return href &&
                href.startsWith("http") &&
                !href.includes("google") &&
                !href.includes("/maps");
        });

        let finalWebsite = websiteLink
            ? websiteLink.getAttribute("href")
            : null;

        // ✅ Phone
        let phoneMatch = card.innerText.match(/(\+?\d[\d\s-]{8,}\d)/);

        // ✅ Google Maps Link (NEW)
        let mapLinkEl = card.querySelector('a[data-cid]');
        let mapLink = mapLinkEl
            ? `https://www.google.com/maps?cid=${mapLinkEl.getAttribute("data-cid")}`
            : null;

        return {
            Name: businessName,
            Rating: ratingMatch ? ratingMatch[1] : null,
            Review: reviewMatch ? reviewMatch[1] : null,
            Website: finalWebsite,
            Phone: phoneMatch ? phoneMatch[1] : null,
            MapsLink: mapLink
        };
    });

    // ✅ CSV Export
    let headers = ['Name','Rating','Reviews','Website','Phone','MapsLink'];

    let rows = leads.map(lead => {
        return headers.map(header => {
            let value = lead[header] || "";
            return `"${value}"`;
        }).join(",");
    });

    let csvContent = [
        headers.join(","),
        ...rows
    ].join("\n");

    let blob = new Blob([csvContent], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
}

// ✅ Message Listener
chrome.runtime.onMessage.addListener((request) => {
    console.log("Message received:", request);

    if (request.action === "EXPORT_LEADS") {
        console.log("Export triggered");
        exportLeads();
    }
});