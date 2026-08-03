const fs = require('fs');

let shopHTML = fs.readFileSync('shop.html', 'utf8');
let idx = 1;
shopHTML = shopHTML.replace(/<div class="product-card"/g, () => {
    let delay = (idx % 4) || 4;
    idx++;
    return `<div class="product-card fade-up delay-${delay}"`;
});
fs.writeFileSync('shop.html', shopHTML);

let indexHTML = fs.readFileSync('index.html', 'utf8');
idx = 1;
indexHTML = indexHTML.replace(/<div class="product-card"/g, () => {
    let delay = (idx % 4) || 4;
    idx++;
    return `<div class="product-card fade-up delay-${delay}"`;
});
fs.writeFileSync('index.html', indexHTML);

let collHTML = fs.readFileSync('collections.html', 'utf8');
idx = 1;
collHTML = collHTML.replace(/<a href="(.*?)" class="collection-card">/g, (match, p1) => {
    let delay = (idx % 4) || 4;
    idx++;
    return `<a href="${p1}" class="collection-card fade-up delay-${delay}">`;
});
fs.writeFileSync('collections.html', collHTML);
