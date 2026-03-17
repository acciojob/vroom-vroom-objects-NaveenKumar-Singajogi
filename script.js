// Complete the js code
function Car(make, model) {}

function SportsCar(make, model, topSpeed) {}

// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;

function Car(make,model){
	this.make=make;
	this.model=model;
	
}

Car.prototype.getMakeModel=function(){
	return this.make+" "+this.model
}

function SportsCar(make,model,topSpeed){
	Car.call(this,make,model)
	this.topSpeed=topSpeed;
}
const sportscar1=new Car("Ferrari","Testarossa",200)
sportscar1.SportsCar();
