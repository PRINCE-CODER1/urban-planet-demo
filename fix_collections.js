const fs = require('fs');
let c = fs.readFileSync('collections.html', 'utf8');

c = c.replace(/href="shop\.html\?category=Outerwear" class="collection-card">\s*<img src="assets\/images\/hero_fall_collection\.png"/, 'href="shop.html" class="collection-card">\n                <img src="assets/images/hero_fall_collection.png"');
c = c.replace(/href="shop\.html\?category=Outerwear" class="collection-card">\s*<img src="assets\/images\/silk_midi_dress\.png"/, 'href="shop.html?category=Dresses" class="collection-card">\n                <img src="assets/images/silk_midi_dress.png"');
c = c.replace(/href="shop\.html\?category=Outerwear" class="collection-card">\s*<img src="assets\/images\/cashmere_turtleneck\.png"/, 'href="shop.html?category=Knitwear" class="collection-card">\n                <img src="assets/images/cashmere_turtleneck.png"');
c = c.replace(/href="shop\.html" class="collection-card">\s*<img src="assets\/images\/wool_overcoat\.png"/, 'href="shop.html?category=Outerwear" class="collection-card">\n                <img src="assets/images/wool_overcoat.png"');

fs.writeFileSync('collections.html', c);
