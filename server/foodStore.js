// To store food data while the server is running
const foods = [
    { id: 1, name: "Pizza", price: 12.99 },
    { id: 2, name: "Fries", price: 2.99 },
    { id: 3, name: "Sundae", price: 3.49 },
    { id: 4, name: "Poutine", price: 6.99 },
    { id: 5, name: "Hotdog", price: 1.50 }
];

// Singleton object to access the food data
const foodStore = {
    // Function to return all food items
    getAll() {
        return foods;
    }
};

module.exports = foodStore;