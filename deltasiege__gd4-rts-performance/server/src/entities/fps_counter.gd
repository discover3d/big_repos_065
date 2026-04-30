extends Node

var f_times := [] # Timestamps of frames rendered in the last second
var t_times := [] # Timestamps of ticks rendered in the last second
var fps := 0 # Frames per second
var tps := 0 # Ticks per second
var f_timer = 0
var t_timer = 0
var interval = 1 # How long to wait between prints (in seconds)

func _physics_process(delta: float) -> void:
	t_timer += delta
	var now := Time.get_ticks_msec()
	while t_times.size() > 0 and t_times[0] <= now - 1000: t_times.pop_front() # Remove frames older than 1 second in the `times` array
	t_times.append(now)
	tps = t_times.size()
	if t_timer > interval:
		print(str(tps) + " TPS")
		t_timer = 0

func _process(delta: float) -> void:
	f_timer += delta
	var now := Time.get_ticks_msec()
	while f_times.size() > 0 and f_times[0] <= now - 1000: f_times.pop_front() # Remove frames older than 1 second in the `times` array
	f_times.append(now)
	fps = f_times.size()
	if f_timer > interval:
		print(str(fps) + " FPS")
		f_timer = 0
