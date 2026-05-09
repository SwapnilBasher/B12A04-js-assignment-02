function onlyCharacter(str) {
    if( (typeof str) !== 'string' || str.length === 0 ) {
        return "Invalid";
    }
    // let result = str.filter( c => c !== " " ).map( c => c.toUpperCase() );

    return str.split('').filter( c => c !== " " ).map( c => c.toUpperCase() ).join(""); 
}

console.log(onlyCharacter("  h e llo wor   ld")); 
console.log(onlyCharacter("Cy   bar- At  tac k  "));
console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  "));
console.log(onlyCharacter("Serv er : : Do wn"));
console.log(onlyCharacter(["hack", "me"]));
console.log(onlyCharacter(""));



