import Player from "./player.js";
import Gameboard from "./gameboard.js";
import Ship from "./ship.js";

const humanGameboard = new Gameboard();
const computerGameboard = new Gameboard();

const humanPlayer = new Player("Cody", true, humanGameboard);
const computerPlayer = new Player("PC", false, computerGameboard);

const humanSmallShip = new Ship(2);
const humanMedShip = new Ship(3);
const humanBigShip = new Ship(4);

const computerSmallShip = new Ship(2);
const computerMedShip = new Ship(3);
const computerBigShip = new Ship(4);

humanPlayer.gameboard.placeShip(humanSmallShip, [0, 0], "horizontal");
humanPlayer.gameboard.placeShip(humanMedShip, [1, 0], "horizontal");
humanPlayer.gameboard.placeShip(humanBigShip, [2, 0], "horizontal");

computerPlayer.gameboard.placeShip(computerSmallShip, [0, 0], "vertical");
computerPlayer.gameboard.placeShip(computerMedShip, [0, 1], "vertical");
computerPlayer.gameboard.placeShip(computerBigShip, [0, 2], "vertical");

console.log(humanPlayer.gameboard);
console.log(computerPlayer.gameboard);
