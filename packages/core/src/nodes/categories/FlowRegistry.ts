/**
 * Flow Control Node Registry
 * Branch, Sequence, Loop, and other control flow nodes
 */

import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, IntPin, BoolPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerFlowNodes(registry: NodeRegistry): void {
  // Sequence - Execute connected pins in order
  registry.register(
    new NodeDefinitionBuilder("flow.sequence", NodeCategory.FLOW, "Sequence")
      .description("Executes pins in sequence (1, 2, 3, etc)")
      .tags("control", "flow")
      .inExec()
      .outExec("Exec 1")
      .outExec("Exec 2")
      .outExec("Exec 3")
      .build()
  );

  // Branch - Conditional execution
  registry.register(
    new NodeDefinitionBuilder("flow.branch", NodeCategory.FLOW, "Branch")
      .description("Branches execution based on condition")
      .tags("control", "flow", "conditional")
      .inExec()
      .in("Condition", BoolPin)
      .outExec("True")
      .outExec("False")
      .build()
  );

  // Switch on Bool
  registry.register(
    new NodeDefinitionBuilder("flow.switch_bool", NodeCategory.FLOW, "Switch on Bool")
      .description("Switches based on boolean value")
      .tags("control", "flow", "conditional")
      .inExec()
      .in("Selection", BoolPin)
      .outExec("True")
      .outExec("False")
      .build()
  );

  // Switch on Int
  registry.register(
    new NodeDefinitionBuilder("flow.switch_int", NodeCategory.FLOW, "Switch on Int")
      .description("Switches based on integer value")
      .tags("control", "flow", "conditional")
      .inExec()
      .in("Selection", IntPin)
      .outExec("0")
      .outExec("1")
      .outExec("2")
      .outExec("Default")
      .build()
  );

  // For Loop
  registry.register(
    new NodeDefinitionBuilder("flow.for_loop", NodeCategory.FLOW, "For Loop")
      .description("Loops from 0 to LastIndex")
      .tags("control", "flow", "loop")
      .inExec()
      .in("FirstIndex", IntPin, "FirstIndex", 0)
      .in("LastIndex", IntPin, "LastIndex", 10)
      .outExec("Loop Body")
      .outExec("Completed")
      .out("Index", IntPin)
      .build()
  );

  // While Loop
  registry.register(
    new NodeDefinitionBuilder("flow.while_loop", NodeCategory.FLOW, "While Loop")
      .description("Loops while condition is true")
      .tags("control", "flow", "loop")
      .inExec()
      .in("Condition", BoolPin)
      .outExec("Body")
      .outExec("Completed")
      .build()
  );

  // Do-While Loop
  registry.register(
    new NodeDefinitionBuilder("flow.do_while_loop", NodeCategory.FLOW, "Do While Loop")
      .description("Loops while condition is true (executes at least once)")
      .tags("control", "flow", "loop")
      .inExec()
      .in("Condition", BoolPin)
      .outExec("Body")
      .outExec("Completed")
      .build()
  );

  // Gate (Open/Close)
  registry.register(
    new NodeDefinitionBuilder("flow.gate", NodeCategory.FLOW, "Gate")
      .description("Allows or blocks execution based on gate state")
      .tags("control", "flow")
      .inExec("Enter")
      .in("bOpen", BoolPin, "Is Open", true)
      .outExec("Exit")
      .property("bOpen", "boolean", "Is Open", true)
      .build()
  );

  // Do Once
  registry.register(
    new NodeDefinitionBuilder("flow.do_once", NodeCategory.FLOW, "Do Once")
      .description("Executes only once, then blocks further execution")
      .tags("control", "flow")
      .inExec()
      .outExec("Executed")
      .property("bAlreadyExecuted", "boolean", "Already Executed", false)
      .build()
  );

  // Flip Flop
  registry.register(
    new NodeDefinitionBuilder("flow.flip_flop", NodeCategory.FLOW, "Flip Flop")
      .description("Alternates between A and B")
      .tags("control", "flow")
      .inExec()
      .outExec("A")
      .outExec("B")
      .build()
  );

  // Multi Gate
  registry.register(
    new NodeDefinitionBuilder("flow.multi_gate", NodeCategory.FLOW, "Multi Gate")
      .description("Routes to different outputs based on counter")
      .tags("control", "flow")
      .inExec()
      .in("Index", IntPin)
      .outExec("Out 0")
      .outExec("Out 1")
      .outExec("Out 2")
      .outExec("Out 3")
      .build()
  );

  // Delay
  registry.register(
    new NodeDefinitionBuilder("flow.delay", NodeCategory.FLOW, "Delay")
      .description("Delays execution by specified seconds")
      .tags("time", "flow")
      .latent()
      .inExec()
      .in("Duration", { baseType: "float", isArray: false, isReference: false }, "Duration", 1.0)
      .outExec("Completed")
      .build()
  );

  // Return
  registry.register(
    new NodeDefinitionBuilder("flow.return", NodeCategory.FLOW, "Return")
      .description("Returns from current function/graph")
      .tags("control", "flow")
      .inExec()
      .build()
  );

  // Reroute (for routing wires around nodes)
  registry.register(
    new NodeDefinitionBuilder("flow.reroute", NodeCategory.FLOW, "Reroute")
      .description("Routes execution flow without changing logic (visual only)")
      .tags("control", "flow")
      .inExec()
      .outExec()
      .build()
  );

  // Comment Node (visual only, no execution)
  registry.register(
    new NodeDefinitionBuilder("flow.comment", NodeCategory.FLOW, "Comment")
      .description("Adds a comment to the graph (doesn't execute)")
      .tags("documentation", "visual")
      .property("CommentText", "string", "Comment", "Enter comment here")
      .property("CommentSize", "number", "Size", 400)
      .build()
  );
}
