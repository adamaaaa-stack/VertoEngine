/**
 * Array Node Registry
 * Array/List manipulation nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, IntPin, AnyPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerArrayNodes(registry: NodeRegistry): void {
  // Make Array
  registry.register(
    new NodeDefinitionBuilder("array.make", NodeCategory.ARRAY, "Make Array")
      .description("Creates an array from individual elements")
      .tags("array", "collection")
      .pure()
      .in("Element 0", AnyPin)
      .in("Element 1", AnyPin)
      .in("Element 2", AnyPin)
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Get (by index)
  registry.register(
    new NodeDefinitionBuilder("array.get", NodeCategory.ARRAY, "Get")
      .description("Gets element at index from array")
      .tags("array", "collection", "access")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Index", IntPin)
      .out("Element", AnyPin)
      .out("Found", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Set (by index)
  registry.register(
    new NodeDefinitionBuilder("array.set", NodeCategory.ARRAY, "Set")
      .description("Sets element at index in array")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Index", IntPin)
      .in("Element", AnyPin)
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Add
  registry.register(
    new NodeDefinitionBuilder("array.add", NodeCategory.ARRAY, "Add")
      .description("Adds element to end of array")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Element", AnyPin)
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .out("Index", IntPin)
      .build()
  );

  // Insert
  registry.register(
    new NodeDefinitionBuilder("array.insert", NodeCategory.ARRAY, "Insert")
      .description("Inserts element at index")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Index", IntPin)
      .in("Element", AnyPin)
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Remove Index
  registry.register(
    new NodeDefinitionBuilder("array.remove_index", NodeCategory.ARRAY, "Remove Index")
      .description("Removes element at index")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Index", IntPin)
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Remove Element
  registry.register(
    new NodeDefinitionBuilder("array.remove", NodeCategory.ARRAY, "Remove")
      .description("Removes first occurrence of element")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Element", AnyPin)
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .out("Found", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Clear
  registry.register(
    new NodeDefinitionBuilder("array.clear", NodeCategory.ARRAY, "Clear")
      .description("Removes all elements from array")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Length
  registry.register(
    new NodeDefinitionBuilder("array.length", NodeCategory.ARRAY, "Length")
      .description("Returns number of elements in array")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .out("Length", IntPin)
      .build()
  );

  // Contains
  registry.register(
    new NodeDefinitionBuilder("array.contains", NodeCategory.ARRAY, "Contains")
      .description("Checks if array contains element")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Element", AnyPin)
      .out("Contains", { baseType: "bool", isArray: false, isReference: false })
      .out("Index", IntPin)
      .build()
  );

  // Find Index
  registry.register(
    new NodeDefinitionBuilder("array.find_index", NodeCategory.ARRAY, "Find Index")
      .description("Finds index of first occurrence")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Element", AnyPin)
      .out("Index", IntPin)
      .out("Found", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Is Empty
  registry.register(
    new NodeDefinitionBuilder("array.is_empty", NodeCategory.ARRAY, "Is Empty")
      .description("Checks if array is empty")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .out("Is Empty", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Is Valid Index
  registry.register(
    new NodeDefinitionBuilder("array.is_valid_index", NodeCategory.ARRAY, "Is Valid Index")
      .description("Checks if index is valid for array")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Index", IntPin)
      .out("Is Valid", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Reverse
  registry.register(
    new NodeDefinitionBuilder("array.reverse", NodeCategory.ARRAY, "Reverse")
      .description("Reverses the order of elements")
      .tags("array", "collection", "modify")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .outExec()
      .out("Array", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Slice
  registry.register(
    new NodeDefinitionBuilder("array.slice", NodeCategory.ARRAY, "Slice")
      .description("Extracts a portion of the array")
      .tags("array", "collection", "query")
      .pure()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .in("Start Index", IntPin, "Start Index", 0)
      .in("Length", IntPin, "Length", 5)
      .out("Result", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // Concat
  registry.register(
    new NodeDefinitionBuilder("array.concat", NodeCategory.ARRAY, "Concat")
      .description("Concatenates two arrays")
      .tags("array", "collection", "modify")
      .pure()
      .in("Array A", { baseType: "any", isArray: true, isReference: false })
      .in("Array B", { baseType: "any", isArray: true, isReference: false })
      .out("Result", { baseType: "any", isArray: true, isReference: false })
      .build()
  );

  // For Each Loop (iterator)
  registry.register(
    new NodeDefinitionBuilder("array.for_each", NodeCategory.ARRAY, "ForEach Loop")
      .description("Iterates through each element in array")
      .tags("array", "collection", "loop")
      .inExec()
      .in("Array", { baseType: "any", isArray: true, isReference: false })
      .outExec("Loop Body")
      .outExec("Completed")
      .out("Element", AnyPin)
      .out("Index", IntPin)
      .build()
  );
}
