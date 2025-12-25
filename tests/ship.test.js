import Ship from "../src/ship.js";

test("has length of 3", () => {
  const ship = new Ship(3);
  expect(ship.length).toBe(3);
});

test("has zero hits initially", () => {
  const ship = new Ship(3);
  expect(ship.hits).toBe(0);
});

test("hit() increases hits by 1", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.hits).toBe(1);
});

test("is not sunk when hits < length", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});

test("is sunk when hits >= length", () => {
  const ship = new Ship(3);
  for (let i = 1; i <= 3; i++) {
    ship.hit();
  }
  expect(ship.isSunk()).toBe(true);
});
