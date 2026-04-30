extends Node3D

@export var mesh: CapsuleMesh
@export var count = 5000
@export var per_row = 100
@export var offset = Vector3(1, 0, 1)
@export var origin = Vector3(-50, 0, -50)

var rs = RenderingServer
var world3D: World3D
var instances = []
var start_positions = []
var transforms = []
var tmp_trans = Transform3D(Basis.IDENTITY, Vector3.ZERO)

func add(pos: Vector3):
	var instance = rs.instance_create2(mesh, world3D.scenario)
	var trans = Transform3D(Basis.IDENTITY, pos)
	rs.instance_set_transform(instance, trans)
	instances.append(instance)
	start_positions.append(pos)
	transforms.append(trans)

func _ready():
	world3D = get_world_3d()
	var points = Util.get_grid_points(count, per_row, origin, offset)
	for pos in points: add(pos)

func _process(_delta):
	scramble_all_positions()

func scramble_all_positions():
	var idx = 0
	for inst in instances:
		transforms[idx].origin = start_positions[idx]
		transforms[idx].origin += Util.get_random_vec3()
		rs.instance_set_transform(inst, transforms[idx])
		idx += 1
