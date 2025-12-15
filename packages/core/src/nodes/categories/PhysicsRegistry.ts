import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, Vector3Pin, FloatPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerPhysicsNodes(registry: NodeRegistry): void {
  registry.register(
    new NodeDefinitionBuilder("physics.raycast", NodeCategory.PHYSICS, "Raycast")
      .description("Casts a ray and returns hit info")
      .tags("physics", "trace")
      .pure()
      .in("Start", Vector3Pin)
      .in("End", Vector3Pin)
      .out("Hit", { baseType: "bool", isArray: false, isReference: false })
      .out("Location", Vector3Pin)
      .out("Distance", FloatPin)
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("physics.add_force", NodeCategory.PHYSICS, "Add Force")
      .description("Adds force to a physics body")
      .tags("physics", "dynamics")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Force", Vector3Pin)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("physics.add_impulse", NodeCategory.PHYSICS, "Add Impulse")
      .description("Applies an instant impulse")
      .tags("physics", "dynamics")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Impulse", Vector3Pin)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("physics.set_velocity", NodeCategory.PHYSICS, "Set Velocity")
      .description("Sets physics body velocity")
      .tags("physics", "dynamics")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Velocity", Vector3Pin)
      .outExec()
      .build()
  );
}
