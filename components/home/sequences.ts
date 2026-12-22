/// Programs the home terminal types and runs. Each was run with the released vex 1.0.0-rc.1 on macOS arm64,
/// and every [output] is what it printed. The `ls -lh` line keeps the mode, size and name and leaves out
/// the owner, group and date; the binary was 92,136 bytes.
export const sequences = [
  {
    id: 'native',
    label: 'Native binary',
    code: `struct User {
    name: string
    age: int
}

fn main() {
    let user = User(name: "Ann", age: 30)
    println("{user.name} is {user.age}")
}`,
    steps: [
      { command: 'vex run main.vx', output: 'Ann is 30' },
      { command: 'vex build main.vx', output: 'Built main' },
      { command: 'ls -lh main', output: '-rwxr-xr-x  90K  main' },
    ],
  },
  {
    id: 'c',
    label: 'Calling C',
    code: `extern fn sqrt(x: float) -> float

fn main() {
    println("sqrt(2) = {sqrt(2.0)}")
}`,
    steps: [{ command: 'vex run main.vx', output: 'sqrt(2) = 1.4142135623730951' }],
  },
];
