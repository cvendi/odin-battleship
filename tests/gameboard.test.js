import Gameboard from "../gameboard";
import Ship from "../ship";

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
});
