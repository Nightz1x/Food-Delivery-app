# Tiffin Lane — Food Delivery App

**Student:** Ankit Mohanty  
**Course:** Web Development I  
**Assignment:** Lab 5 Capstone  
**Theme:** Food Delivery App

Tiffin Lane is a responsive food delivery demo built with HTML5 and CSS3. Visitors can browse 12 dishes, filter the menu by category, explore three sample kitchens, and try a delivery PIN-code form.

## How to run

1. Keep `index.html` and `style.css` in the same folder.
2. Open `index.html` in a browser, or use **Open with Live Server** in VS Code if you have the extension.
3. Keep your internet connection on so the food photos can load from Unsplash.

## Features

- Hero banner with a **Browse the menu** link.
- Twelve dishes with photos, descriptions, and sample prices.
- Eight food categories, including Mains, Breakfast, and Tacos & Sandwiches.
- CSS-only category filters using radio buttons and the `:has()` selector.
- Three kitchen cards and a delivery form that validates a six-digit PIN code and shows a demo confirmation.
- Keyboard focus styles, a skip link, image alt text, and reduced-motion support.

## Layout and breakpoints

Flexbox aligns the navigation, filter controls, and footer. CSS Grid arranges the dish and kitchen cards. CSS variables keep the colors, spacing, and typography consistent.

| Screen width | Layout |
| --- | --- |
| 1024 px and above | Three card columns with the hero text and image side by side |
| 769–1023 px | Two card columns |
| 481–768 px | One card column with a stacked header and hero |
| 480 px and below | One card column with vertically stacked form controls |

## How to check

- Resize the page to 1440 px, 900 px, and 390 px to see the layout change.
- Select **Mains** to see three dishes, then select **All dishes** to restore the full menu.
- Try a five-digit PIN to see validation. Enter `110001` to see the demo confirmation.

## Optional JavaScript

`script.js` displays the number of dishes in the selected category when linked. Leave it unlinked for the HTML-and-CSS-only submission.

## Image credits

Food photography is sourced from [Unsplash](https://unsplash.com/).
