extends Label

var times := [] # Timestamps of frames rendered in the last second
var fps := 0 # Frames per second

func _process(_delta: float) -> void:
	var now := Time.get_ticks_msec()
	while times.size() > 0 and times[0] <= now - 1000: times.pop_front() # Remove frames older than 1 second in the `times` array
	times.append(now)
	fps = times.size()
	text = str(fps) + " FPS" # Display FPS in the label
