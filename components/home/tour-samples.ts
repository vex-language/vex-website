/// Programs for the home page tour. Each was run with `vex run main.vx` on the released vex 0.3.1, and [output] is everything it printed.
export const tourSamples = [
  {
    "id": "basics",
    "label": "Basics",
    "code": "struct User {\n    name: string\n    age: int\n\n    fn greet() => println(\"Hi, {name}\")\n}\n\nfn main() {\n    let team = [\n        User(name: \"Ann\", age: 31),\n        User(name: \"Kai\", age: 12),\n    ]\n    let adults = team.filter { u in u.age > 17 }\n    for u in adults { u.greet() }\n}",
    "output": "Hi, Ann"
  },
  {
    "id": "errors",
    "label": "Errors",
    "code": "enum PortError { low, tooHigh(value: int) }\n\nfn check(p: int) throws(PortError) -> int {\n    if p < 1024 { throw .low }\n    if p > 65535 { throw .tooHigh(value: p) }\n    return p\n}\n\nfn main() {\n    let port = try check(99999) catch e {\n        println(\"bad port: {e}\")\n        8080\n    }\n    println(\"listening on {port}\")\n}",
    "output": "bad port: PortError.tooHigh(value: 99999)\nlistening on 8080"
  },
  {
    "id": "concurrency",
    "label": "Concurrency",
    "code": "import \"vex:isolate\"\n\nfn fib(n: int) -> int {\n    if n < 2 { return n }\n    return fib(n - 1) + fib(n - 2)\n}\n\nasync fn main() {\n    let jobs = [30, 31, 32].map { n in\n        isolate.run { fib(n) }\n    }\n    for value in await all(jobs) {\n        println(value)\n    }\n}",
    "output": "832040\n1346269\n2178309"
  },
  {
    "id": "interop",
    "label": "C interop",
    "code": "extern fn sqrt(x: float) -> float\nextern fn strlen(s: string) -> uint64\nextern fn abs(x: int32) -> int32\n\nfn main() {\n    println(\"sqrt(2) = {sqrt(2.0)}\")\n    println(\"strlen = {strlen(\"héllo\")}\")\n    println(\"abs(-42) = {abs(-42)}\")\n}",
    "output": "sqrt(2) = 1.4142135623730951\nstrlen = 6\nabs(-42) = 42"
  },
];
