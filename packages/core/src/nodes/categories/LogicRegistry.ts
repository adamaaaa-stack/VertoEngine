/**
 * Logic Node Registry
 * Boolean logic and comparison nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, BoolPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerLogicNodes(registry: NodeRegistry): void {
  // AND
  registry.register(
    new NodeDefinitionBuilder("logic.and", NodeCategory.LOGIC, "AND")
      .description("Logical AND of two booleans")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .in("B", BoolPin)
      .out("Result", BoolPin)
      .build()
  );

  // OR
  registry.register(
    new NodeDefinitionBuilder("logic.or", NodeCategory.LOGIC, "OR")
      .description("Logical OR of two booleans")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .in("B", BoolPin)
      .out("Result", BoolPin)
      .build()
  );

  // NOT
  registry.register(
    new NodeDefinitionBuilder("logic.not", NodeCategory.LOGIC, "NOT")
      .description("Logical NOT (inverts boolean)")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .out("Result", BoolPin)
      .build()
  );

  // XOR
  registry.register(
    new NodeDefinitionBuilder("logic.xor", NodeCategory.LOGIC, "XOR")
      .description("Exclusive OR (true if inputs differ)")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .in("B", BoolPin)
      .out("Result", BoolPin)
      .build()
  );

  // NAND
  registry.register(
    new NodeDefinitionBuilder("logic.nand", NodeCategory.LOGIC, "NAND")
      .description("NOT AND")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .in("B", BoolPin)
      .out("Result", BoolPin)
      .build()
  );

  // NOR
  registry.register(
    new NodeDefinitionBuilder("logic.nor", NodeCategory.LOGIC, "NOR")
      .description("NOT OR")
      .tags("boolean", "logic")
      .pure()
      .in("A", BoolPin)
      .in("B", BoolPin)
      .out("Result", BoolPin)
      .build()
  );
}
