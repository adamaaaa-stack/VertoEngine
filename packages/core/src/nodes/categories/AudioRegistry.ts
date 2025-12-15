import { NodeRegistry } from "../NodeRegistry";
import { NodeDefinitionBuilder, Vector3Pin, FloatPin } from "../NodeDefinitionBuilder";
import { NodeCategory } from "@verto/shared";

export function registerAudioNodes(registry: NodeRegistry): void {
  registry.register(
    new NodeDefinitionBuilder("audio.play_sound_2d", NodeCategory.AUDIO, "Play Sound 2D")
      .description("Plays a 2D sound")
      .tags("audio", "sound")
      .inExec()
      .in("Sound", { baseType: "string", isArray: false, isReference: false })
      .in("Volume", FloatPin, "Volume", 1.0)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("audio.play_sound_3d", NodeCategory.AUDIO, "Play Sound at Location")
      .description("Plays a 3D sound at location")
      .tags("audio", "sound", "spatial")
      .inExec()
      .in("Sound", { baseType: "string", isArray: false, isReference: false })
      .in("Location", Vector3Pin)
      .in("Volume", FloatPin, "Volume", 1.0)
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("audio.stop_sound", NodeCategory.AUDIO, "Stop Sound")
      .description("Stops a playing sound")
      .tags("audio", "sound")
      .inExec()
      .in("Sound ID", { baseType: "int", isArray: false, isReference: false })
      .outExec()
      .build()
  );

  registry.register(
    new NodeDefinitionBuilder("audio.set_volume", NodeCategory.AUDIO, "Set Volume")
      .description("Sets sound volume")
      .tags("audio", "sound")
      .inExec()
      .in("Sound ID", { baseType: "int", isArray: false, isReference: false })
      .in("Volume", FloatPin)
      .outExec()
      .build()
  );
}
