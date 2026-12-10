function pet(type){
    switch(type){
        case 'cat':
            window.open("./pets/cat.html", "_popup"+Math.random(), "width=300,height=300");
            break;
    }
}