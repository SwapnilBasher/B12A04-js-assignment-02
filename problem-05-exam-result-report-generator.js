function resultReport(marks) {
    if (Array.isArray(marks) !== true) {
        return "Invalid";
    }
    else if (marks.length === 0) {
        let obj = {
            finalScore: 0,
            pass: 0,
            fail: 0
        }
        return obj;
    }
    else {
        let obj = {
            finalScore: 0,
            pass: 0,
            fail: 0
        }
        for (let i = 0; i < marks.length; i++) {
            obj.finalScore += marks[i];
            if (marks[i] >= 40) {
                obj.pass += 1;
            }
            else {
                obj.fail += 1;
            }
        }
        obj.finalScore = Math.round(obj.finalScore / marks.length); 
        return obj;
    }
}

console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12 ,87]));
console.log(resultReport([99]));
console.log(resultReport(100));





