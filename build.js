const fs = require('fs');
const buildHTML = require('./generate_ui');
const { pages, svgs } = require('./part1');
const pagesRest = require('./part2');
const pagesPart3 = require('./part3');

const fullPagesObj = { ...pages, ...pagesRest, ...pagesPart3 };
const finalHtml = buildHTML(fullPagesObj);

fs.writeFileSync('relaychain_prototype.html', finalHtml, 'utf8');
console.log('Successfully generated relaychain_prototype.html');
