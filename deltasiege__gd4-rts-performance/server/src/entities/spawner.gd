extends Node3D

@export var active = true
@export var unit_template: PackedScene
@export var per_row = 100
@export var offset = Vector3(1, 0, 1)
@export var origin = Vector3(-50, 0, -50)

var instances = []
var start_positions = []

func add(scene: PackedScene, pos: Vector3):
	if !scene: return
	var instance = scene.instantiate()
	instance.position = pos
	add_child(instance)
	instances.append(instance)
	start_positions.append(pos)

func _ready():
	if !active: return
	var count = int(Util.get_cmdline_arg("count", 100))
	print("Spawning: ", count)
	var points = Util.get_grid_points(count, per_row, origin, offset)
	for pos in points: add(unit_template, pos)
	print("Instances: ", instances.size())

func _physics_process(_delta):
	if !active: return
	var isNodeUnit = (unit_template != null) and (unit_template.resource_path == "res://entities/node_unit.tscn")
	if isNodeUnit: scramble_all_positions()

func scramble_all_positions():
	var idx = 0
	var new_pos
	for inst in instances:
		inst.position = start_positions[idx]
		new_pos = Util.get_random_vec3()
		new_pos.y = 0
		inst.position += new_pos
		idx += 1

