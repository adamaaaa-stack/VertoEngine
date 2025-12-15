/**
 * String Node Registry
 * String manipulation and text operations
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, StringPin, IntPin, AnyPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerStringNodes(registry: NodeRegistry): void {
  // Append
  registry.register(
    new NodeDefinitionBuilder("string.append", NodeCategory.STRING, "Append")
      .description("Concatenates strings together")
      .tags("string", "text")
      .pure()
      .in("A", StringPin)
      .in("B", StringPin)
      .out("Result", StringPin)
      .build()
  );

  // Length
  registry.register(
    new NodeDefinitionBuilder("string.length", NodeCategory.STRING, "Length")
      .description("Returns the length of a string")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .out("Length", IntPin)
      .build()
  );

  // Contains
  registry.register(
    new NodeDefinitionBuilder("string.contains", NodeCategory.STRING, "Contains")
      .description("Checks if string contains a substring")
      .tags("string", "text", "search")
      .pure()
      .in("String", StringPin)
      .in("Substring", StringPin)
      .out("Contains", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Starts With
  registry.register(
    new NodeDefinitionBuilder("string.starts_with", NodeCategory.STRING, "Starts With")
      .description("Checks if string starts with substring")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .in("Prefix", StringPin)
      .out("Result", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Ends With
  registry.register(
    new NodeDefinitionBuilder("string.ends_with", NodeCategory.STRING, "Ends With")
      .description("Checks if string ends with substring")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .in("Suffix", StringPin)
      .out("Result", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // To Upper
  registry.register(
    new NodeDefinitionBuilder("string.to_upper", NodeCategory.STRING, "To Upper")
      .description("Converts string to uppercase")
      .tags("string", "text", "case")
      .pure()
      .in("String", StringPin)
      .out("Result", StringPin)
      .build()
  );

  // To Lower
  registry.register(
    new NodeDefinitionBuilder("string.to_lower", NodeCategory.STRING, "To Lower")
      .description("Converts string to lowercase")
      .tags("string", "text", "case")
      .pure()
      .in("String", StringPin)
      .out("Result", StringPin)
      .build()
  );

  // Substring
  registry.register(
    new NodeDefinitionBuilder("string.substring", NodeCategory.STRING, "Substring")
      .description("Extracts a substring from Start Index for Length characters")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .in("Start Index", IntPin, "Start Index", 0)
      .in("Length", IntPin, "Length", 5)
      .out("Result", StringPin)
      .build()
  );

  // Find Index
  registry.register(
    new NodeDefinitionBuilder("string.find_index", NodeCategory.STRING, "Find Index")
      .description("Finds the index of a substring")
      .tags("string", "text", "search")
      .pure()
      .in("String", StringPin)
      .in("Substring", StringPin)
      .out("Index", IntPin)
      .out("Found", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );

  // Replace
  registry.register(
    new NodeDefinitionBuilder("string.replace", NodeCategory.STRING, "Replace")
      .description("Replaces all occurrences of a substring")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .in("From", StringPin)
      .in("To", StringPin)
      .out("Result", StringPin)
      .build()
  );

  // Split
  registry.register(
    new NodeDefinitionBuilder("string.split", NodeCategory.STRING, "Split")
      .description("Splits a string by delimiter")
      .tags("string", "text", "array")
      .pure()
      .in("String", StringPin)
      .in("Delimiter", StringPin)
      .out("Result", { baseType: "string", isArray: true, isReference: false })
      .build()
  );

  // Trim
  registry.register(
    new NodeDefinitionBuilder("string.trim", NodeCategory.STRING, "Trim")
      .description("Removes leading and trailing whitespace")
      .tags("string", "text")
      .pure()
      .in("String", StringPin)
      .out("Result", StringPin)
      .build()
  );

  // To String
  registry.register(
    new NodeDefinitionBuilder("string.to_string", NodeCategory.STRING, "To String")
      .description("Converts any value to string")
      .tags("string", "text", "conversion")
      .pure()
      .in("Value", AnyPin)
      .out("Result", StringPin)
      .build()
  );

  // Concat Multiple
  registry.register(
    new NodeDefinitionBuilder("string.concat", NodeCategory.STRING, "Concat")
      .description("Concatenates multiple strings")
      .tags("string", "text")
      .pure()
      .in("Strings", { baseType: "string", isArray: true, isReference: false })
      .in("Separator", StringPin, "Separator", "")
      .out("Result", StringPin)
      .build()
  );

  // Format String (simple version)
  registry.register(
    new NodeDefinitionBuilder("string.format", NodeCategory.STRING, "Format String")
      .description("Formats a string with placeholders {0}, {1}, etc")
      .tags("string", "text", "formatting")
      .pure()
      .in("Format", StringPin, "Format", "Hello {0}")
      .in("Arg 0", AnyPin, "Arg 0", "")
      .in("Arg 1", AnyPin, "Arg 1", "")
      .in("Arg 2", AnyPin, "Arg 2", "")
      .out("Result", StringPin)
      .build()
  );

  // String Equals (case insensitive)
  registry.register(
    new NodeDefinitionBuilder("string.equals_case_insensitive", NodeCategory.STRING, "Equals")
      .description("Case-insensitive string comparison")
      .tags("string", "text", "comparison")
      .pure()
      .in("A", StringPin)
      .in("B", StringPin)
      .out("Result", { baseType: "bool", isArray: false, isReference: false })
      .build()
  );
}
