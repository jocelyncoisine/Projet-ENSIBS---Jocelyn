function promotion(année){
var img ;
if(année==2023){
img = "promotion 2023.jpg"
}
else if (année == 2022){
img = "promotion 2022.jpg"
}
else {
img = "promotion 2021.jpg"
}
document.getElementById("monImage"). src = img; //Permet de récupérer une image à partir de son identificant
}