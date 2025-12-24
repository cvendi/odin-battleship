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

  receiveAttack([row, col]) {
    // check if ship present at coordinates
    // if yes, call ship.hit()
    // if no, add to missedAttacks

    if (this.ships.length === 0) {
      console.log(`No ships on board`);
      return 0;
    } else {
      this.ships.some((obj) => {
        console.log(`Checking object: ${obj}`);

        return obj.coordinates.some((coordArray) => {
          if (coordArray.includes(row || col)) {
            console.log(`Hit detected`);
            obj.ship.hit();
            console.log(`Ship ${obj.ship} has ${obj.ship.hits} hits`);
            return true;
          } else {
            console.log(`Hit missed`);
            this.missedAttacks.push([row, col]);
            return true;
          }
        });
      });
      console.log(this.missedAttacks);
    }
  }
}
