import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

const gameboard = new Gameboard();
const ship = new Ship(3);
const ship2 = new Ship(3);

gameboard.placeShip(ship, [0, 0], "horizontal");
gameboard.placeShip(ship2, [2, 5], "vertical");
gameboard.receiveAttack([0, 0]);

console.log(gameboard.allShipsAreSunk());
