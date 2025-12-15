/**
 * Event Node Registry
 * Event listeners and event-related nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerEventNodes(registry: NodeRegistry): void {
  // BeginPlay Event
  registry.register(
    new NodeDefinitionBuilder("event.begin_play", NodeCategory.EVENT, "BeginPlay")
      .description("Called when the game starts")
      .tags("event", "lifecycle")
      .event()
      .outExec()
      .build()
  );

  // EndPlay Event
  registry.register(
    new NodeDefinitionBuilder("event.end_play", NodeCategory.EVENT, "EndPlay")
      .description("Called when the game ends")
      .tags("event", "lifecycle")
      .event()
      .outExec()
      .build()
  );

  // Tick Event
  registry.register(
    new NodeDefinitionBuilder("event.tick", NodeCategory.EVENT, "Tick")
      .description("Called every frame")
      .tags("event", "lifecycle", "update")
      .event()
      .outExec()
      .out("Delta Time", { baseType: "float", isArray: false, isReference: false })
      .build()
  );

  // Input Key Pressed
  registry.register(
    new NodeDefinitionBuilder("event.input_key_pressed", NodeCategory.EVENT, "Input Key Pressed")
      .description("Called when a key is pressed")
      .tags("event", "input")
      .event()
      .property("Key", "string", "Key", "Space")
      .outExec()
      .out("Key", { baseType: "string", isArray: false, isReference: false })
      .build()
  );

  // Input Key Released
  registry.register(
    new NodeDefinitionBuilder("event.input_key_released", NodeCategory.EVENT, "Input Key Released")
      .description("Called when a key is released")
      .tags("event", "input")
      .event()
      .property("Key", "string", "Key", "Space")
      .outExec()
      .out("Key", { baseType: "string", isArray: false, isReference: false })
      .build()
  );

  // Mouse Click
  registry.register(
    new NodeDefinitionBuilder("event.mouse_click", NodeCategory.EVENT, "Mouse Click")
      .description("Called when mouse is clicked")
      .tags("event", "input", "mouse")
      .event()
      .property("MouseButton", "select", "Mouse Button", "Left", [
        { value: "Left", label: "Left" },
        { value: "Right", label: "Right" },
        { value: "Middle", label: "Middle" },
      ])
      .outExec()
      .out("Mouse Position", { baseType: "vector2", isArray: false, isReference: false })
      .build()
  );

  // Mouse Move
  registry.register(
    new NodeDefinitionBuilder("event.mouse_move", NodeCategory.EVENT, "Mouse Move")
      .description("Called when mouse moves")
      .tags("event", "input", "mouse")
      .event()
      .outExec()
      .out("Mouse Position", { baseType: "vector2", isArray: false, isReference: false })
      .out("Mouse Delta", { baseType: "vector2", isArray: false, isReference: false })
      .build()
  );

  // Mouse Scroll
  registry.register(
    new NodeDefinitionBuilder("event.mouse_scroll", NodeCategory.EVENT, "Mouse Scroll")
      .description("Called when mouse wheel scrolls")
      .tags("event", "input", "mouse")
      .event()
      .outExec()
      .out("Scroll Value", { baseType: "float", isArray: false, isReference: false })
      .out("Mouse Position", { baseType: "vector2", isArray: false, isReference: false })
      .build()
  );

  // Touch Began
  registry.register(
    new NodeDefinitionBuilder("event.touch_began", NodeCategory.EVENT, "Touch Began")
      .description("Called when a touch begins")
      .tags("event", "input", "touch")
      .event()
      .outExec()
      .out("Touch Position", { baseType: "vector2", isArray: false, isReference: false })
      .out("Touch ID", { baseType: "int", isArray: false, isReference: false })
      .build()
  );

  // Touch Moved
  registry.register(
    new NodeDefinitionBuilder("event.touch_moved", NodeCategory.EVENT, "Touch Moved")
      .description("Called when a touch moves")
      .tags("event", "input", "touch")
      .event()
      .outExec()
      .out("Touch Position", { baseType: "vector2", isArray: false, isReference: false })
      .out("Touch Delta", { baseType: "vector2", isArray: false, isReference: false })
      .out("Touch ID", { baseType: "int", isArray: false, isReference: false })
      .build()
  );

  // Touch Ended
  registry.register(
    new NodeDefinitionBuilder("event.touch_ended", NodeCategory.EVENT, "Touch Ended")
      .description("Called when a touch ends")
      .tags("event", "input", "touch")
      .event()
      .outExec()
      .out("Touch Position", { baseType: "vector2", isArray: false, isReference: false })
      .out("Touch ID", { baseType: "int", isArray: false, isReference: false })
      .build()
  );

  // Collision Begin
  registry.register(
    new NodeDefinitionBuilder("event.collision_begin", NodeCategory.EVENT, "Collision Begin")
      .description("Called when collision begins")
      .tags("event", "physics", "collision")
      .event()
      .outExec()
      .out("Other Actor", { baseType: "entity", isArray: false, isReference: false })
      .out("Hit Location", { baseType: "vector3", isArray: false, isReference: false })
      .out("Normal", { baseType: "vector3", isArray: false, isReference: false })
      .build()
  );

  // Collision End
  registry.register(
    new NodeDefinitionBuilder("event.collision_end", NodeCategory.EVENT, "Collision End")
      .description("Called when collision ends")
      .tags("event", "physics", "collision")
      .event()
      .outExec()
      .out("Other Actor", { baseType: "entity", isArray: false, isReference: false })
      .build()
  );

  // Overlap Begin
  registry.register(
    new NodeDefinitionBuilder("event.overlap_begin", NodeCategory.EVENT, "Overlap Begin")
      .description("Called when an overlap begins")
      .tags("event", "physics", "overlap")
      .event()
      .outExec()
      .out("Other Actor", { baseType: "entity", isArray: false, isReference: false })
      .build()
  );

  // Overlap End
  registry.register(
    new NodeDefinitionBuilder("event.overlap_end", NodeCategory.EVENT, "Overlap End")
      .description("Called when an overlap ends")
      .tags("event", "physics", "overlap")
      .event()
      .outExec()
      .out("Other Actor", { baseType: "entity", isArray: false, isReference: false })
      .build()
  );

  // Custom Event
  registry.register(
    new NodeDefinitionBuilder("event.custom", NodeCategory.EVENT, "Custom Event")
      .description("User-defined custom event")
      .tags("event", "custom")
      .event()
      .property("EventName", "string", "Event Name", "MyEvent")
      .outExec()
      .build()
  );

  // Fire Custom Event
  registry.register(
    new NodeDefinitionBuilder("event.fire_custom", NodeCategory.EVENT, "Fire Custom Event")
      .description("Triggers a custom event")
      .tags("event", "custom")
      .inExec()
      .in("Event Name", { baseType: "string", isArray: false, isReference: false })
      .outExec()
      .build()
  );

  // Delay Event
  registry.register(
    new NodeDefinitionBuilder("event.delay", NodeCategory.EVENT, "Delay Event")
      .description("Fires an event after a delay")
      .tags("event", "timing")
      .latent()
      .inExec()
      .in("Event Name", { baseType: "string", isArray: false, isReference: false })
      .in("Delay", { baseType: "float", isArray: false, isReference: false }, "Delay", 1.0)
      .outExec()
      .build()
  );
}
