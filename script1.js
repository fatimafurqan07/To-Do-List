// class Restaurant {
//     constructor(Restaurant_name){
//     this.name = Restaurant_name;
//     }
// }

// class NewMeal extends Restaurant{
//     constructor(Restaurant_name, meal2) {
//         super(Restaurant_name);
//         this.meal2 = meal2;
        
//     }
// }

// let myRestaurant = new  NewMeal('Kurtos Bistro', 'Alfredo Fettuccine');
// document.write(`The restaurant named ${Restaurant_name} just introduced ${NewMeal}!`);

class Restaurant {
    constructor(Restaurant_name) {
        this.name = Restaurant_name;
    }
}

class NewMeal extends Restaurant {
    constructor(Restaurant_name, meal2) {
        super(Restaurant_name);
        this.meal2 = meal2;
    }
}

let myRestaurant = new NewMeal('Kurtos Bistro', 'Alfredo Fettuccine');
document.write(`The restaurant named ${myRestaurant.name} just introduced ${myRestaurant.meal2}!`);
