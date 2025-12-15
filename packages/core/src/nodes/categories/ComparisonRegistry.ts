/**
 * Comparison Node Registry
 * Equality, inequality, and relational comparison nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import {
  NodeDefinitionBuilder,
  FloatPin,
  IntPin,
  BoolPin,
  StringPin,
  AnyPin,
} from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerComparisonNodes(registry: NodeRegistry): void {
  // Equal (Any type)
  registry.register(
    new NodeDefinitionBuilder("comparison.equal_any", NodeCategory.COMPARISON, "Equal")
      .description("Returns true if A equals B")
      .tags("comparison", "equality")
      .pure()
      .in("A", AnyPin)
      .in("B", AnyPin)
      .out("Result", BoolPin)
      .build()
  );

  // Not Equal (Any type)
  registry.register(
    new NodeDefinitionBuilder(
      "comparison.not_equal_any",
      NodeCategory.COMPARISON,
      "Not Equal"
    )
      .description("Returns true if A does not equal B")
      .tags("comparison", "equality")
      .pure()
      .in("A", AnyPin)
      .in("B", AnyPin)
      .out("Result", BoolPin)
      .build()
  );

  // Equal (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.equal_float", NodeCategory.COMPARISON, "Equal Float")
      .description("Returns true if floats are approximately equal")
      .tags("comparison", "equality")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .in("Tolerance", FloatPin, "Tolerance", 0.0001)
      .out("Result", BoolPin)
      .build()
  );

  // Equal (Int)
  registry.register(
    new NodeDefinitionBuilder("comparison.equal_int", NodeCategory.COMPARISON, "Equal Int")
      .description("Returns true if integers are equal")
      .tags("comparison", "equality")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", BoolPin)
      .build()
  );

  // Equal (String)
  registry.register(
    new NodeDefinitionBuilder("comparison.equal_string", NodeCategory.COMPARISON, "Equal String")
      .description("Returns true if strings are equal")
      .tags("comparison", "equality")
      .pure()
      .in("A", StringPin)
      .in("B", StringPin)
      .out("Result", BoolPin)
      .build()
  );

  // Greater Than (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.greater_float", NodeCategory.COMPARISON, "Greater >")
      .description("Returns true if A > B")
      .tags("comparison", "relational")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", BoolPin)
      .build()
  );

  // Greater Than (Int)
  registry.register(
    new NodeDefinitionBuilder("comparison.greater_int", NodeCategory.COMPARISON, "Greater > (Int)")
      .description("Returns true if A > B")
      .tags("comparison", "relational")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", BoolPin)
      .build()
  );

  // Less Than (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.less_float", NodeCategory.COMPARISON, "Less <")
      .description("Returns true if A < B")
      .tags("comparison", "relational")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", BoolPin)
      .build()
  );

  // Less Than (Int)
  registry.register(
    new NodeDefinitionBuilder("comparison.less_int", NodeCategory.COMPARISON, "Less < (Int)")
      .description("Returns true if A < B")
      .tags("comparison", "relational")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", BoolPin)
      .build()
  );

  // Greater or Equal (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.greater_equal_float", NodeCategory.COMPARISON, ">=")
      .description("Returns true if A >= B")
      .tags("comparison", "relational")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", BoolPin)
      .build()
  );

  // Greater or Equal (Int)
  registry.register(
    new NodeDefinitionBuilder("comparison.greater_equal_int", NodeCategory.COMPARISON, ">= (Int)")
      .description("Returns true if A >= B")
      .tags("comparison", "relational")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", BoolPin)
      .build()
  );

  // Less or Equal (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.less_equal_float", NodeCategory.COMPARISON, "<=")
      .description("Returns true if A <= B")
      .tags("comparison", "relational")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", BoolPin)
      .build()
  );

  // Less or Equal (Int)
  registry.register(
    new NodeDefinitionBuilder("comparison.less_equal_int", NodeCategory.COMPARISON, "<= (Int)")
      .description("Returns true if A <= B")
      .tags("comparison", "relational")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", BoolPin)
      .build()
  );

  // In Range (Float)
  registry.register(
    new NodeDefinitionBuilder("comparison.in_range_float", NodeCategory.COMPARISON, "In Range")
      .description("Returns true if Value is between Min and Max (inclusive)")
      .tags("comparison", "range")
      .pure()
      .in("Value", FloatPin)
      .in("Min", FloatPin, "Min", 0)
      .in("Max", FloatPin, "Max", 100)
      .out("Result", BoolPin)
      .build()
  );

  // In Range (Int)
  registry.register(
    new NodeDefinitionBuilder(
      "comparison.in_range_int",
      NodeCategory.COMPARISON,
      "In Range (Int)"
    )
      .description("Returns true if Value is between Min and Max (inclusive)")
      .tags("comparison", "range")
      .pure()
      .in("Value", IntPin)
      .in("Min", IntPin, "Min", 0)
      .in("Max", IntPin, "Max", 100)
      .out("Result", BoolPin)
      .build()
  );

  // Nearly Equal (Float)
  registry.register(
    new NodeDefinitionBuilder(
      "comparison.nearly_equal",
      NodeCategory.COMPARISON,
      "Nearly Equal"
    )
      .description("Returns true if floats are nearly equal within tolerance")
      .tags("comparison", "equality")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .in("ErrorTolerance", FloatPin, "Error Tolerance", 0.0001)
      .out("Result", BoolPin)
      .build()
  );
}
