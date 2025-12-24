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
    this.ships.push({ ship, coordinates: coords });
  }
}
