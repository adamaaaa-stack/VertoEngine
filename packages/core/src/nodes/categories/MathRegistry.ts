/**
 * Math Node Registry
 * Arithmetic and mathematical operations
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, FloatPin, IntPin, Vector3Pin, Vector2Pin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerMathNodes(registry: NodeRegistry): void {
  // Add Float
  registry.register(
    new NodeDefinitionBuilder("math.add_float", NodeCategory.MATH, "Add Float")
      .description("Adds two floating point numbers")
      .tags("arithmetic", "math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Add Int
  registry.register(
    new NodeDefinitionBuilder("math.add_int", NodeCategory.MATH, "Add Int")
      .description("Adds two integers")
      .tags("arithmetic", "math")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Subtract Float
  registry.register(
    new NodeDefinitionBuilder("math.subtract_float", NodeCategory.MATH, "Subtract Float")
      .description("Subtracts B from A")
      .tags("arithmetic", "math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Subtract Int
  registry.register(
    new NodeDefinitionBuilder("math.subtract_int", NodeCategory.MATH, "Subtract Int")
      .description("Subtracts B from A")
      .tags("arithmetic", "math")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Multiply Float
  registry.register(
    new NodeDefinitionBuilder("math.multiply_float", NodeCategory.MATH, "Multiply Float")
      .description("Multiplies two floating point numbers")
      .tags("arithmetic", "math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Multiply Int
  registry.register(
    new NodeDefinitionBuilder("math.multiply_int", NodeCategory.MATH, "Multiply Int")
      .description("Multiplies two integers")
      .tags("arithmetic", "math")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Divide Float
  registry.register(
    new NodeDefinitionBuilder("math.divide_float", NodeCategory.MATH, "Divide Float")
      .description("Divides A by B")
      .tags("arithmetic", "math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Divide Int
  registry.register(
    new NodeDefinitionBuilder("math.divide_int", NodeCategory.MATH, "Divide Int")
      .description("Divides A by B (integer division)")
      .tags("arithmetic", "math")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Modulo
  registry.register(
    new NodeDefinitionBuilder("math.modulo", NodeCategory.MATH, "Modulo")
      .description("A modulo B (remainder)")
      .tags("arithmetic", "math")
      .pure()
      .in("A", IntPin)
      .in("B", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Absolute Value Float
  registry.register(
    new NodeDefinitionBuilder("math.abs_float", NodeCategory.MATH, "Absolute Float")
      .description("Returns the absolute value of a float")
      .tags("math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Absolute Value Int
  registry.register(
    new NodeDefinitionBuilder("math.abs_int", NodeCategory.MATH, "Absolute Int")
      .description("Returns the absolute value of an int")
      .tags("math")
      .pure()
      .in("Value", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Min Float
  registry.register(
    new NodeDefinitionBuilder("math.min_float", NodeCategory.MATH, "Min Float")
      .description("Returns the minimum of two values")
      .tags("math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Max Float
  registry.register(
    new NodeDefinitionBuilder("math.max_float", NodeCategory.MATH, "Max Float")
      .description("Returns the maximum of two values")
      .tags("math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Clamp Float
  registry.register(
    new NodeDefinitionBuilder("math.clamp_float", NodeCategory.MATH, "Clamp Float")
      .description("Clamps value between min and max")
      .tags("math")
      .pure()
      .in("Value", FloatPin)
      .in("Min", FloatPin)
      .in("Max", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Floor
  registry.register(
    new NodeDefinitionBuilder("math.floor", NodeCategory.MATH, "Floor")
      .description("Returns the floor of a float")
      .tags("math", "rounding")
      .pure()
      .in("Value", FloatPin)
      .out("Result", IntPin)
      .build()
  );

  // Ceil
  registry.register(
    new NodeDefinitionBuilder("math.ceil", NodeCategory.MATH, "Ceil")
      .description("Returns the ceiling of a float")
      .tags("math", "rounding")
      .pure()
      .in("Value", FloatPin)
      .out("Result", IntPin)
      .build()
  );

  // Round
  registry.register(
    new NodeDefinitionBuilder("math.round", NodeCategory.MATH, "Round")
      .description("Rounds a float to nearest integer")
      .tags("math", "rounding")
      .pure()
      .in("Value", FloatPin)
      .out("Result", IntPin)
      .build()
  );

  // Sine
  registry.register(
    new NodeDefinitionBuilder("math.sin", NodeCategory.MATH, "Sin")
      .description("Returns sine of an angle in radians")
      .tags("trigonometry", "math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Cosine
  registry.register(
    new NodeDefinitionBuilder("math.cos", NodeCategory.MATH, "Cos")
      .description("Returns cosine of an angle in radians")
      .tags("trigonometry", "math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Tangent
  registry.register(
    new NodeDefinitionBuilder("math.tan", NodeCategory.MATH, "Tan")
      .description("Returns tangent of an angle in radians")
      .tags("trigonometry", "math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Square Root
  registry.register(
    new NodeDefinitionBuilder("math.sqrt", NodeCategory.MATH, "Square Root")
      .description("Returns square root of a number")
      .tags("math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Power
  registry.register(
    new NodeDefinitionBuilder("math.power", NodeCategory.MATH, "Power")
      .description("Returns A raised to the power of B")
      .tags("math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Lerp (Linear Interpolation)
  registry.register(
    new NodeDefinitionBuilder("math.lerp", NodeCategory.MATH, "Lerp")
      .description("Linear interpolation between A and B at amount Alpha (0-1)")
      .tags("interpolation", "math")
      .pure()
      .in("A", FloatPin)
      .in("B", FloatPin)
      .in("Alpha", FloatPin, "Alpha", 0.5)
      .out("Result", FloatPin)
      .build()
  );

  // Random Float
  registry.register(
    new NodeDefinitionBuilder("math.random_float", NodeCategory.MATH, "Random Float")
      .description("Returns a random float between 0 and 1")
      .tags("random", "math")
      .pure()
      .out("Result", FloatPin)
      .build()
  );

  // Random Range Float
  registry.register(
    new NodeDefinitionBuilder("math.random_range_float", NodeCategory.MATH, "Random Range Float")
      .description("Returns a random float between Min and Max")
      .tags("random", "math")
      .pure()
      .in("Min", FloatPin, "Min", 0)
      .in("Max", FloatPin, "Max", 100)
      .out("Result", FloatPin)
      .build()
  );

  // Random Range Int
  registry.register(
    new NodeDefinitionBuilder("math.random_range_int", NodeCategory.MATH, "Random Range Int")
      .description("Returns a random integer between Min and Max")
      .tags("random", "math")
      .pure()
      .in("Min", IntPin, "Min", 0)
      .in("Max", IntPin, "Max", 100)
      .out("Result", IntPin)
      .build()
  );

  // Negation Float
  registry.register(
    new NodeDefinitionBuilder("math.negate_float", NodeCategory.MATH, "Negate Float")
      .description("Negates a float value")
      .tags("math")
      .pure()
      .in("Value", FloatPin)
      .out("Result", FloatPin)
      .build()
  );

  // Negation Int
  registry.register(
    new NodeDefinitionBuilder("math.negate_int", NodeCategory.MATH, "Negate Int")
      .description("Negates an int value")
      .tags("math")
      .pure()
      .in("Value", IntPin)
      .out("Result", IntPin)
      .build()
  );

  // Vector Add
  registry.register(
    new NodeDefinitionBuilder("math.vector3_add", NodeCategory.MATH, "Vector Add")
      .description("Adds two 3D vectors")
      .tags("vector", "math")
      .pure()
      .in("A", Vector3Pin)
      .in("B", Vector3Pin)
      .out("Result", Vector3Pin)
      .build()
  );

  // Vector Subtract
  registry.register(
    new NodeDefinitionBuilder("math.vector3_subtract", NodeCategory.MATH, "Vector Subtract")
      .description("Subtracts B from A")
      .tags("vector", "math")
      .pure()
      .in("A", Vector3Pin)
      .in("B", Vector3Pin)
      .out("Result", Vector3Pin)
      .build()
  );

  // Vector Magnitude
  registry.register(
    new NodeDefinitionBuilder("math.vector3_length", NodeCategory.MATH, "Vector Length")
      .description("Returns the magnitude of a vector")
      .tags("vector", "math")
      .pure()
      .in("Vector", Vector3Pin)
      .out("Length", FloatPin)
      .build()
  );

  // Vector Normalize
  registry.register(
    new NodeDefinitionBuilder("math.vector3_normalize", NodeCategory.MATH, "Vector Normalize")
      .description("Returns normalized vector (magnitude 1)")
      .tags("vector", "math")
      .pure()
      .in("Vector", Vector3Pin)
      .out("Result", Vector3Pin)
      .build()
  );

  // Vector Dot Product
  registry.register(
    new NodeDefinitionBuilder("math.vector3_dot", NodeCategory.MATH, "Vector Dot Product")
      .description("Returns dot product of two vectors")
      .tags("vector", "math")
      .pure()
      .in("A", Vector3Pin)
      .in("B", Vector3Pin)
      .out("Result", FloatPin)
      .build()
  );

  // Vector Cross Product
  registry.register(
    new NodeDefinitionBuilder("math.vector3_cross", NodeCategory.MATH, "Vector Cross Product")
      .description("Returns cross product of two vectors")
      .tags("vector", "math")
      .pure()
      .in("A", Vector3Pin)
      .in("B", Vector3Pin)
      .out("Result", Vector3Pin)
      .build()
  );

  // Vector Distance
  registry.register(
    new NodeDefinitionBuilder("math.vector3_distance", NodeCategory.MATH, "Vector Distance")
      .description("Returns distance between two vectors")
      .tags("vector", "math")
      .pure()
      .in("A", Vector3Pin)
      .in("B", Vector3Pin)
      .out("Distance", FloatPin)
      .build()
  );

  // Make Vector3
  registry.register(
    new NodeDefinitionBuilder("math.make_vector3", NodeCategory.MATH, "Make Vector3")
      .description("Constructs a vector from X, Y, Z components")
      .tags("vector", "math")
      .pure()
      .in("X", FloatPin, "X", 0)
      .in("Y", FloatPin, "Y", 0)
      .in("Z", FloatPin, "Z", 0)
      .out("Result", Vector3Pin)
      .build()
  );

  // Break Vector3
  registry.register(
    new NodeDefinitionBuilder("math.break_vector3", NodeCategory.MATH, "Break Vector3")
      .description("Breaks a vector into X, Y, Z components")
      .tags("vector", "math")
      .pure()
      .in("Vector", Vector3Pin)
      .out("X", FloatPin)
      .out("Y", FloatPin)
      .out("Z", FloatPin)
      .build()
  );

  // Make Vector2
  registry.register(
    new NodeDefinitionBuilder("math.make_vector2", NodeCategory.MATH, "Make Vector2")
      .description("Constructs a 2D vector from X, Y components")
      .tags("vector", "math")
      .pure()
      .in("X", FloatPin, "X", 0)
      .in("Y", FloatPin, "Y", 0)
      .out("Result", Vector2Pin)
      .build()
  );

  // Break Vector2
  registry.register(
    new NodeDefinitionBuilder("math.break_vector2", NodeCategory.MATH, "Break Vector2")
      .description("Breaks a 2D vector into X, Y components")
      .tags("vector", "math")
      .pure()
      .in("Vector", Vector2Pin)
      .out("X", FloatPin)
      .out("Y", FloatPin)
      .build()
  );
}
