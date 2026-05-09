function totalFine( fare ) {
    if( (typeof fare) !== 'number' || fare <= 0  ) {
        return "Invalid";
    }
    return fare + fare*(20/100) + 30;
}

console.log( totalFine( "Gorib tai ticket katinai" ) ); 

