export default class Gameboard {
  constructor() {
    this.ships = [];
    this.missedAttacks = [];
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

    if (this.ships.length === 0) {
      return 0;
    } else {
      this.ships.some((obj) => {
        return obj.coordinates.some((coordArray) => {
          if (coordArray.includes(row || col)) {
            obj.ship.hit();
            return true;
          } else {
            this.missedAttacks.push([row, col]);
            return true;
          }
        });
      });
    }
  }

  allShipsAreSunk() {
    return this.ships.every((shipObj) => shipObj.ship.isSunk());
  }
}
