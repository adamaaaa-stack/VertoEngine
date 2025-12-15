import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, Vector3Pin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerEntityNodes(registry: NodeRegistry): void {
  registry.register(
    new NodeDefinitionBuilder("entity.spawn", NodeCategory.ENTITY, "Spawn Actor")
      .description("Spawns an actor in the world")
      .tags("entity", "actor")
      .latent()
      .inExec()
      .in("Class", { baseType: "string", isArray: false, isReference: false })
      .in("Location", Vector3Pin)
      .outExec()
      .out("Actor", { baseType: "entity", isArray: false, isReference: false })
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("entity.destroy", NodeCategory.ENTITY, "Destroy Actor")
      .description("Destroys an actor")
      .tags("entity", "actor")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("entity.set_location", NodeCategory.ENTITY, "Set Actor Location")
      .description("Sets actor location")
      .tags("entity", "actor", "transform")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Location", Vector3Pin)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("entity.set_rotation", NodeCategory.ENTITY, "Set Actor Rotation")
      .description("Sets actor rotation")
      .tags("entity", "actor", "transform")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Rotation", Vector3Pin)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("entity.get_location", NodeCategory.ENTITY, "Get Actor Location")
      .description("Gets actor location")
      .tags("entity", "actor", "transform")
      .pure()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .out("Location", Vector3Pin)
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("entity.set_visibility", NodeCategory.ENTITY, "Set Visibility")
      .description("Sets actor visibility")
      .tags("entity", "actor", "rendering")
      .inExec()
      .in("Actor", { baseType: "entity", isArray: false, isReference: false })
      .in("Visible", { baseType: "bool", isArray: false, isReference: false })
      .outExec()
      .build()
  );
}
