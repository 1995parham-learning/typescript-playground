enum Access {
  None = 0,
  Create = 1 << 0,
  Read = 1 << 1,
  Update = 1 << 2,
  Delete = 1 << 3,
}

type ScopeConstructor = new (access: Access) => Scope;

abstract class Scope {
  private static registry = new Map<string, ScopeConstructor>();

  protected static readonly name: string = "none";

  constructor(private access: Access = Access.None) {}

  public toString(): string {
    return `${this.constructor.name}:${this.access.toString(2)}`;
  }

  public static fromString(input: string): Scope | null {
    let [scope, access] = input.split(":", 2);
    let p = Number.parseInt(access || "0", 2);
    let c = Scope.registry.get(scope || "none");
    if (c) {
      return new c(p as Access);
    }
    return null;
  }

  public static register(c: ScopeConstructor) {
    Scope.registry.set(c.name, c);
  }
}

/**
 * Checks if a scope has a specific access.
 * @param scopeAccesses The combined access of the scope.
 * @param requiredAccesses The single access to check for.
 * @returns boolean indicating if the access is present.
 */
function hasPermission(
  scopeAccesses: Access,
  requiredAccesses: Access,
): boolean {
  return (scopeAccesses & requiredAccesses) === requiredAccesses;
}

class ScopeA extends Scope {
  protected static readonly name: string = "A";
}

Scope.register(ScopeA);

let a = new ScopeA(Access.Read).toString();
console.log(a);
let s = Scope.fromString(a);
console.log(s);
