enum Access {
  None = 0,
  Create = 1 << 0,
  Read = 1 << 1,
  Update = 1 << 2,
  Delete = 1 << 3,
}

interface AccessedControlRouter {
  access(): Access;
  name(): string;
}

type AccessedControlRouterFrom<T> = {
  fromString(input: string): T;
  new (...args: any[]): T;
};

function parse<
  T extends AccessedControlRouter,
  Ctor extends AccessedControlRouterFrom<T>,
>(ctor: Ctor, input: string): T {
  return ctor.fromString(input);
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

class HealthzAccessedControlRouter implements AccessedControlRouter {
  static fromString(input: string): HealthzAccessedControlRouter {
    return new HealthzAccessedControlRouter();
  }

  constructor(private readonly access: Access) {}

  getN() {
    return this.n;
  }
}
