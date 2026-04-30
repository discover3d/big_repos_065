extends Node

@export var active = true
@export var per_row = 100
@export var offset = Vector3(1, 0, 1)
@export var origin = Vector3(-50, 0, -50)

var units = []
var next_uid = 0

func get_uid():
	next_uid += 1
	return next_uid - 1

func add(pos: Vector3):
	var unit = { "id": get_uid(), "pos": pos, "start_pos": pos }
	units.append(unit)

func _ready():
	if !active: return
	var count = int(Util.get_cmdline_arg("count", 100))
	print("Spawning: ", count)
	var points = Util.get_grid_points(count, per_row, origin, offset)
	for pos in points: add(pos)
	print("Units: ", units.size())

func _physics_process(_delta):
	scramble_all_positions()

func scramble_all_positions():
	var new_pos
	for unit in units:
		unit.pos = unit.start_pos
		new_pos = Util.get_random_vec3()
		new_pos.y = 0
		unit.pos += new_pos
