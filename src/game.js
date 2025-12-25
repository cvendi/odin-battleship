import Player from "./player.js";
import Gameboard from "./gameboard.js";
import Ship from "./ship.js";
import { DOMController } from "./dom.js";

class Game {
  constructor() {
    this.humanGameboard = new Gameboard();
    this.computerGameboard = new Gameboard();
    this.humanPlayer = new Player("You", true, this.humanGameboard);
    this.computerPlayer = new Player("Computer", false, this.computerGameboard);
  }

  placeShips() {
    // create and place ships on the board

    let playerSmallShip = new Ship(2);
    let playerMedShip = new Ship(3);
    let playerMedShip2 = new Ship(3);
    let playerLargeShip = new Ship(4);

    let computerSmallShip = new Ship(2);
    let computerMedShip = new Ship(3);
    let computerMedShip2 = new Ship(3);
    let computerLargeShip = new Ship(4);

    this.humanGameboard.placeShip(playerSmallShip, [0, 0], "horizontal");
    this.humanGameboard.placeShip(playerMedShip, [2, 0], "horizontal");
    this.humanGameboard.placeShip(playerMedShip2, [4, 8], "vertical");
    this.humanGameboard.placeShip(playerLargeShip, [5, 5], "vertical");

    this.computerGameboard.placeShip(computerSmallShip, [0, 4], "horizontal");
    this.computerGameboard.placeShip(computerMedShip, [3, 0], "horizontal");
    this.computerGameboard.placeShip(computerMedShip2, [8, 3], "horizontal");
    this.computerGameboard.placeShip(computerLargeShip, [4, 7], "vertical");
  }

  start() {
    this.placeShips();

    console.log(this.humanPlayer);
    console.log(this.computerPlayer);

    DOMController.renderBoards(this.humanGameboard, this.computerGameboard);
  }

  handlePlayerAttack(row, col) {
    // game logic
    DOMController.updateDisplay();
  }
}

const game = new Game();
game.start();
