let result = prompt("Enter Your Number");

if (result >= 80){
    document.write("A+");
}else if (result >= 70){
    document.write("A");
}else if (result >= 60){
    document.write("A-");
}else if (result >= 50){
    document.write("B");
}else if (result >= 40){
    document.write("C");
}else if (result >= 33){
    document.write("D");
}else if (result <= 32){
    document.write("F");
}