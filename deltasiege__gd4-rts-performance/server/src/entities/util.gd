extends Node
class_name Util

static func get_grid_points(count: int, per_row: int, origin: Vector3, offset: Vector3):
	var points = []
	var row = 0
	var col = 0
	for _idx in count:
		points.append(origin + Vector3(offset.x * col, 0, offset.z * row))
		if col + 1 == per_row: col = 0; row += 1;
		else: col += 1
	return points

static func get_random_vec3():
	return Vector3(randf_range(-1, 1), randf_range(-1, 1), randf_range(-1, 1))

static func get_cmdline_arg(arg_name: String, default: Variant = null) -> Variant:
	var arguments = {}
	for argument in OS.get_cmdline_args():
		if argument.find("=") > -1:
			var key_value = argument.split("=")
			arguments[key_value[0].lstrip("--")] = key_value[1]
	var arg = arguments.get(arg_name)
	return arg if arg != null else default

