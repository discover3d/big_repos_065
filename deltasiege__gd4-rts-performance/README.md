# Godot 4 RTS Performance

The purpose of this project is to determine the performance capabilities of a multiplayer Godot engine RTS game. 

## Client goals

- 100k 3D transforms simulated, updating positions and collision checks every tick 
- Use GPU compute shader to increase performance
- Use Multimesh if necessary to increase performance

## Server goals

- 100k 3D transforms simulated, updating positions and collision checks every tick
- Authoritative game sim running on a free-tier CPU only cloud machine
- Sync entire game state as well as deltas to enable join at any point functionality
- Use CPP if necessary to optimize position and collision calculations

## Findings

`baseline.tscn`
	- 0 units at 144 FPS
`simple_cpp.tscn`
	- 5k units at ~79 FPS
	- 10k units at ~26 FPS
	- 50k units at ~2 FPS ????
`simple_node.tscn`
	- 5k units at ~52 FPS
	- 10k units at ~26 FPS
	- 50k units at ~8 FPS ????
`server_node.tscn`
	- 5k units at ~60 FPS
	- 10k units at ~30 FPS
	- 50k units at ~9 FPS
`shader.tscn`



## Compiling

It takes about 10 mins to compile from scratch

```
cd scripts
bun compile.ts
```

## References

- https://docs.godotengine.org/en/stable/tutorials/scripting/gdextension/gdextension_cpp_example.html#creating-a-simple-plugin
- https://github.com/samdze/godot-native-bullets-plugin
- https://github.com/niXman/mingw-builds-binaries/releases

## Useful stuff I learned

### Printing to console

```cpp
#include <godot_cpp/variant/utility_functions.hpp>
UtilityFunctions::print("foo");
```

### Preventing running in editor

```cpp
#include <godot_cpp/classes/engine.hpp>
if(Engine::get_singleton()->is_editor_hint()) {
  return;
}
```

Or in constructor (to disable for multiple process loops)

```cpp
#include <godot_cpp/classes/engine.hpp>
Unit::Unit() {
	if(Engine::get_singleton()->is_editor_hint()) {
		set_process_mode(Node::ProcessMode::PROCESS_MODE_DISABLED);
	}
```

### `*.gdextension` file config

#### Allow hot-reloading

```ini
[configuration]
reloadable = true
```

#### Change icon

```ini
[icons]
<extension name> = "res://dsIcon.png"
```
