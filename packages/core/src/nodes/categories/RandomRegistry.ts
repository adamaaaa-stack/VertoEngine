/**
 * Random Node Registry
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, FloatPin, IntPin, BoolPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerRandomNodes(registry: NodeRegistry): void {
  registry.register(
    new NodeDefinitionBuilder("random.float", NodeCategory.RANDOM, "Random Float")
      .description("Random float 0-1")
      .tags("random")
      .pure()
      .out("Result", FloatPin)
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("random.int", NodeCategory.RANDOM, "Random Int")
      .description("Random integer")
      .tags("random")
      .pure()
      .in("Max", IntPin, "Max", 100)
      .out("Result", IntPin)
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("random.bool", NodeCategory.RANDOM, "Random Bool")
      .description("Random boolean")
      .tags("random")
      .pure()
      .out("Result", BoolPin)
      .build()
  );
}
