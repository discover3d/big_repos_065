#include "unit.h"
#include <godot_cpp/core/class_db.hpp>
#include <godot_cpp/classes/engine.hpp>
#include <godot_cpp/variant/utility_functions.hpp>

using namespace godot;

void Unit::_bind_methods() {
}

Unit::Unit() {
	// Initialize any variables here.
	start_position = get_position();
}

Unit::~Unit() {
	// Add your cleanup here.
}

void Unit::_ready() {
  if(Engine::get_singleton()->is_editor_hint()) {
    return;
  }

  start_position = get_position();
}

void Unit::_physics_process(double delta) {
  if(Engine::get_singleton()->is_editor_hint()) {
		return;
	}

  Vector3 random_position = Vector3(
    UtilityFunctions::randf_range(-1.0, 1.0),
    0,
    UtilityFunctions::randf_range(-1.0, 1.0)
  );

	set_position(start_position + random_position);
}