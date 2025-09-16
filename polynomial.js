const fs = require('fs');

function baseToDecimal(value, base) {
    let num = 0;
    for (let i = 0; i < value.length; i++) {
        const d = value[i].toLowerCase();
        num = num * base + (d >= '0' && d <= '9' ? d.charCodeAt(0) - '0'.charCodeAt(0) : d.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
    }
    return num;
}

function extractPoints(json) {
    const k = json.keys.k;
    const points = [];
    let cnt = 0;
    Object.keys(json)
        .filter(key => key !== 'keys')
        .sort((a, b) => parseInt(a) - parseInt(b))
        .forEach((key, i) => {
            if (cnt < k) {
                const root = json[key];
                points.push({
                    x: cnt + 1,
                    y: baseToDecimal(root.value, parseInt(root.base, 10))
                });
                cnt++;
            }
        });
    return points;
}

function lagrangeConstantTerm(points) {
    const k = points.length;
    let c = 0;
    for (let i = 0; i < k; i++) {
        let li = 1;
        for (let j = 0; j < k; j++) {
            if (i !== j) {
                li *= (0 - points[j].x) / (points[i].x - points[j].x);
            }
        }
        c += li * points[i].y;
    }
    return Math.round(c);
}

function main() {
    const jsonData = fs.readFileSync('input.json', 'utf-8');
    const input = JSON.parse(jsonData);
    const points = extractPoints(input);
    const c_term = lagrangeConstantTerm(points);
    console.log(c_term);
}

main();
