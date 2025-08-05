function age() {
    var d1 = parseInt(document.getElementById('date').value);
    var m1 = parseInt(document.getElementById('month').value);
    var y1 = parseInt(document.getElementById('year').value);

    var date = new Date();
    var d2 = date.getDate();
    var m2 = 1 + date.getMonth(); // Months are 0-indexed
    var y2 = date.getFullYear();

    var month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Handle day borrow
    if (d1 > d2) {
        d2 += month[(m2 - 2 + 12) % 12]; // Safe wrap-around
        m2--;
    }

    // Handle month borrow
    if (m1 > m2) {
        m2 += 12;
        y2--;
    }

    var d = d2 - d1;
    var m = m2 - m1;
    var y = y2 - y1;

    document.getElementById('age').innerHTML = 'Your age is ' + y + ' years, ' + m + ' months, and ' + d + ' days.';
}
