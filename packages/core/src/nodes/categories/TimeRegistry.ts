/**
 * Time Node Registry
 * Timing and delay operations
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerTimeNodes(registry: NodeRegistry): void {
  registry.register(
    new NodeDefinitionBuilder("time.delay", NodeCategory.TIME, "Delay")
      .description("Delays execution")
      .tags("time", "async")
      .latent()
      .inExec()
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 1)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("time.timer", NodeCategory.TIME, "Timer")
      .description("Elapsed timer")
      .tags("time")
      .inExec()
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 1)
      .outExec()
      .out("Elapsed", { baseType: "float", isArray: false, isReference: false })
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("time.get_delta_time", NodeCategory.TIME, "Get Delta Time")
      .description("Gets time since last frame")
      .tags("time")
      .pure()
      .out("Delta Time", { baseType: "float", isArray: false, isReference: false })
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("time.get_time", NodeCategory.TIME, "Get Time")
      .description("Gets current elapsed time")
      .tags("time")
      .pure()
      .out("Time", { baseType: "float", isArray: false, isReference: false })
      .build()
  );
}
