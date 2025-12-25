import Gameboard from "../src/gameboard";
import Ship from "../src/ship";

test("can place a ship on the board", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);
  gameboard.placeShip(ship, [0, 0], "horizontal");
  expect(gameboard.ships.length).toBe(1);
});

test("ship placed horizontally", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);

  gameboard.placeShip(ship, [0, 0], "horizontal");

  expect(gameboard.ships[0].coordinates).toEqual([
    [0, 0],
    [0, 1],
    [0, 2],
  ]);
});

test("ship placed vertically", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);

  gameboard.placeShip(ship, [2, 5], "vertical");

  expect(gameboard.ships[0].coordinates).toEqual([
    [2, 5],
    [3, 5],
    [4, 5],
  ]);
});

test("receiveAttack on empty square records miss", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);

  gameboard.placeShip(ship, [2, 5], "horizontal");
  gameboard.receiveAttack([0, 0]);

  expect(gameboard.missedAttacks).toContainEqual([0, 0]);
});

test("receiveAttack on occupied square records hit", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);

  gameboard.placeShip(ship, [0, 0], "horizontal");
  gameboard.receiveAttack([0, 0]);

  expect(gameboard.missedAttacks).not.toContainEqual([0, 0]);
  expect(ship.hits).toBe(1);
});

test("all ships on board are sunk", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);
  const ship2 = new Ship(3);

  gameboard.placeShip(ship, [0, 0], "horizontal");
  gameboard.placeShip(ship2, [2, 5], "vertical");
  for (let i = 0; i <= 3; i++) {
    ship.hit();
    ship2.hit();
  }

  expect(gameboard.allShipsAreSunk()).toBe(true);
});

test("one ship is sunk while one remains", () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);
  const ship2 = new Ship(3);

  gameboard.placeShip(ship, [0, 0], "horizontal");
  gameboard.placeShip(ship2, [2, 5], "vertical");
  for (let i = 0; i <= 3; i++) {
    ship.hit();
  }

  expect(gameboard.allShipsAreSunk()).toBe(false);
});
