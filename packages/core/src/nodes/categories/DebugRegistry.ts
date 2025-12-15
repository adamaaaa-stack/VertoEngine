/**
 * Debug Node Registry
 * Debugging and diagnostic nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, AnyPin, StringPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerDebugNodes(registry: NodeRegistry): void {
  // Print String
  registry.register(
    new NodeDefinitionBuilder("debug.print_string", NodeCategory.DEBUG, "Print String")
      .description("Prints a message to the console")
      .tags("debug", "logging")
      .inExec()
      .in("Message", StringPin)
      .in("Print to Screen", { baseType: "bool", isArray: false, isReference: false }, "Print to Screen", true)
      .in("Print to Log", { baseType: "bool", isArray: false, isReference: false }, "Print to Log", true)
      .in("Text Color", { baseType: "color", isArray: false, isReference: false }, "Text Color")
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 2.0)
      .outExec()
      .build()
  );

  // Print Value
  registry.register(
    new NodeDefinitionBuilder("debug.print_value", NodeCategory.DEBUG, "Print Value")
      .description("Prints any value to console in formatted way")
      .tags("debug", "logging", "inspect")
      .inExec()
      .in("Value", AnyPin)
      .in("Prefix", StringPin, "Prefix", "Value: ")
      .outExec()
      .build()
  );

  // Assert
  registry.register(
    new NodeDefinitionBuilder("debug.assert", NodeCategory.DEBUG, "Assert")
      .description("Asserts condition is true, logs error if false")
      .tags("debug", "testing")
      .inExec()
      .in("Condition", { baseType: "bool", isArray: false, isReference: false })
      .in("Message", StringPin, "Message", "Assertion failed")
      .outExec("Executed")
      .build()
  );

  // Breakpoint
  registry.register(
    new NodeDefinitionBuilder("debug.breakpoint", NodeCategory.DEBUG, "Breakpoint")
      .description("Pauses execution for debugging")
      .tags("debug", "debugging")
      .inExec()
      .outExec()
      .property("bEnabled", "boolean", "Enabled", true)
      .build()
  );

  // Draw Debug Line (visual debugging)
  registry.register(
    new NodeDefinitionBuilder("debug.draw_line", NodeCategory.DEBUG, "Draw Debug Line")
      .description("Draws a debug line in world space")
      .tags("debug", "visualization")
      .inExec()
      .in("LineStart", { baseType: "vector3", isArray: false, isReference: false })
      .in("LineEnd", { baseType: "vector3", isArray: false, isReference: false })
      .in("Color", { baseType: "color", isArray: false, isReference: false }, "Color")
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 0)
      .outExec()
      .build()
  );

  // Draw Debug Point
  registry.register(
    new NodeDefinitionBuilder("debug.draw_point", NodeCategory.DEBUG, "Draw Debug Point")
      .description("Draws a debug point in world space")
      .tags("debug", "visualization")
      .inExec()
      .in("Location", { baseType: "vector3", isArray: false, isReference: false })
      .in("Color", { baseType: "color", isArray: false, isReference: false }, "Color")
      .in("Size", { baseType: "float", isArray: false, isReference: false }, "Size", 10)
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 0)
      .outExec()
      .build()
  );

  // Draw Debug Sphere
  registry.register(
    new NodeDefinitionBuilder("debug.draw_sphere", NodeCategory.DEBUG, "Draw Debug Sphere")
      .description("Draws a debug sphere in world space")
      .tags("debug", "visualization")
      .inExec()
      .in("Center", { baseType: "vector3", isArray: false, isReference: false })
      .in("Radius", { baseType: "float", isArray: false, isReference: false }, "Radius", 50)
      .in("Color", { baseType: "color", isArray: false, isReference: false }, "Color")
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 0)
      .outExec()
      .build()
  );

  // Draw Debug Box
  registry.register(
    new NodeDefinitionBuilder("debug.draw_box", NodeCategory.DEBUG, "Draw Debug Box")
      .description("Draws a debug box in world space")
      .tags("debug", "visualization")
      .inExec()
      .in("Center", { baseType: "vector3", isArray: false, isReference: false })
      .in("Extent", { baseType: "vector3", isArray: false, isReference: false }, "Extent")
      .in("Color", { baseType: "color", isArray: false, isReference: false }, "Color")
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 0)
      .outExec()
      .build()
  );

  // Get Tick Time
  registry.register(
    new NodeDefinitionBuilder("debug.get_tick_time", NodeCategory.DEBUG, "Get Tick Time")
      .description("Returns the time since last frame")
      .tags("debug", "timing")
      .pure()
      .out("Delta Time", { baseType: "float", isArray: false, isReference: false })
      .out("Total Time", { baseType: "float", isArray: false, isReference: false })
      .build()
  );

  // Debug Watch Variable
  registry.register(
    new NodeDefinitionBuilder("debug.watch", NodeCategory.DEBUG, "Watch")
      .description("Watches a variable and displays its value")
      .tags("debug", "inspection")
      .inExec()
      .in("Value", AnyPin)
      .in("Name", StringPin, "Name", "Watch")
      .outExec()
      .build()
  );

  // Clear Debug Lines
  registry.register(
    new NodeDefinitionBuilder("debug.clear_debug_display", NodeCategory.DEBUG, "Clear Debug Display")
      .description("Clears all debug drawn shapes")
      .tags("debug", "visualization")
      .inExec()
      .outExec()
      .build()
  );

  // Log Warning
  registry.register(
    new NodeDefinitionBuilder("debug.log_warning", NodeCategory.DEBUG, "Log Warning")
      .description("Logs a warning message")
      .tags("debug", "logging")
      .inExec()
      .in("Message", StringPin)
      .outExec()
      .build()
  );

  // Log Error
  registry.register(
    new NodeDefinitionBuilder("debug.log_error", NodeCategory.DEBUG, "Log Error")
      .description("Logs an error message")
      .tags("debug", "logging")
      .inExec()
      .in("Message", StringPin)
      .outExec()
      .build()
  );
}
