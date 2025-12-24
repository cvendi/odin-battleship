import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

const gameboard = new Gameboard();
const ship = new Ship(3);
gameboard.placeShip(ship, [2, 5], "horizontal");
gameboard.receiveAttack([0, 0]);
