#ifndef UNIT_H
#define UNIT_H

#include <godot_cpp/classes/node3d.hpp>

namespace godot
{
	class Unit : public Node3D
	{
		GDCLASS(Unit, Node3D)

	private:
		Vector3 start_position;

	protected:
		static void _bind_methods();

	public:
		Unit();
		~Unit();

		void _ready() override;
		void _physics_process(double delta) override;
	};
}

#endif