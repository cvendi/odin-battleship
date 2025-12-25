export default class Gameboard {
  constructor() {
    this.ships = [];
    this.missedAttacks = [];
    this.attackedCoordinates = [];
  }

  placeShip(ship, startCoord, orientation) {
    // place Ship object vertically or horizontally at startCoord coordinates
    const coords = [];

    if (orientation === "vertical") {
      for (let i = 0; i < ship.length; i++) {
        coords.push([startCoord[0] + i, startCoord[1]]);
      }
    } else if (orientation === "horizontal") {
      for (let i = 0; i < ship.length; i++) {
        coords.push([startCoord[0], startCoord[1] + i]);
      }
    }
    this.ships.push({ ship: ship, coordinates: coords });
  }

  receiveAttack([row, col]) {
    // check if ship present at coordinates
    // if yes, call ship.hit()
    // if no, add to missedAttacks

    let hit = false;

    for (const shipObj of this.ships) {
      for (const coord of shipObj.coordinates) {
        if (coord[0] === row && coord[1] === col) {
          shipObj.ship.hit();
          hit = true;
          break;
        }
      }
      if (hit) break;
    }

    this.attackedCoordinates.push([row, col]);

    if (!hit) {
      this.missedAttacks.push([row, col]);
    }
  }

  allShipsAreSunk() {
    return this.ships.every((shipObj) => shipObj.ship.isSunk());
  }
}
