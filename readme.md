# Local Lead Exporter (Chrome Extension)

A lightweight Chrome extension that extracts local business leads from Google search results and exports them into a CSV file for outreach or analysis.

This tool scrapes visible Google local business cards and collects useful lead information such as business name, rating, reviews, website, and phone number.

The exported data is automatically downloaded as a CSV file that can be opened in Excel, Google Sheets, or any spreadsheet software.

---

## Features

* Extracts local business leads directly from Google search results
* Captures:

  * Business Name
  * Rating
  * Number of Reviews
  * Website
  * Phone Number
* Exports data to CSV instantly
* Works directly in the browser (no backend required)
* Simple one-click export using a Chrome extension popup

---

## Tech Stack

* JavaScript
* Chrome Extension (Manifest V3)
* DOM Parsing
* Regex for data extraction
* CSV generation using Blob API

---

## Installation

1. Download or clone this repository.

2. Open Chrome and go to:

```
chrome://extensions/
```

3. Enable **Developer Mode** (top right).

4. Click **Load Unpacked**.

5. Select the project folder.

6. The extension will appear in your Chrome toolbar.

---

## Usage

1. Go to Google and search for a local business category.

Example:

```
gyms in mumbai
restaurants in delhi
dentists in bangalore
```

2. Scroll to load multiple business cards.

3. Click the **Local Lead Exporter** extension icon.

4. Click **Export Leads**.

5. A file named:

```
leads.csv
```

will automatically download.

Open the file in Excel or Google Sheets.

---

## Extracted Data Fields

The exported CSV includes the following columns:

| Field   | Description                         |
| ------- | ----------------------------------- |
| Name    | Business name                       |
| Rating  | Google rating                       |
| Review  | Total review count                  |
| Website | Business website if available       |
| Phone   | Phone number extracted from listing |

---

## Limitations

* Only extracts leads currently visible in the page DOM.
* Some businesses may not show phone numbers or websites.
* Requires manual scrolling to load more results.

---

## Future Improvements

Possible upgrades:

* Automatic scrolling to load more leads
* Duplicate removal
* Filtering by rating or review count
* Export additional fields like address or category
* UI improvements for the popup

---

## Disclaimer

This tool is intended for educational and personal productivity purposes. Always follow Google’s terms of service and respect data usage policies.

---

Built as a learning project while exploring:

* Web scraping
* Chrome extension development
* DOM data extraction
* Lead generation automation
